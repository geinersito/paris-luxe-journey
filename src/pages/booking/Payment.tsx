import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import BookingProgress from "@/components/booking/BookingProgress";
import { supabase } from "@/integrations/supabase/client";
import { TermsAndPayment } from "@/components/booking/TermsAndPayment";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocationDetails } from "@/hooks/booking/useLocationDetails";
import { StripePaymentForm } from "@/components/booking/StripePaymentForm";
import { useBooking } from "@/contexts/BookingContext";
import {
  loadBookingSession,
  sanitizeBookingData,
  publicBookingLocation,
} from "@/lib/bookingSession";
import { FunctionsHttpError } from "@supabase/supabase-js";
import {
  Loader2,
  AlertCircle,
  MapPin,
  Calendar,
  Clock,
  Users,
  Shield,
} from "lucide-react";

const CONFLICT_ERROR_CODES = new Set(["23P01", "23505"]);
const CONFLICT_ERROR_MARKERS = [
  "exclusion constraint",
  "bookings_no_overlap",
  "bookings_unique_vehicle_pickup",
];

class ConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConflictError";
  }
}

const isResponseLike = (value: unknown): value is Response => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Response;
  return (
    typeof candidate.clone === "function" &&
    typeof candidate.json === "function" &&
    typeof candidate.text === "function"
  );
};

const extractCodeFromPayload = (payload: unknown): string | null => {
  if (!payload || typeof payload !== "object") {
    return null;
  }

  const record = payload as Record<string, unknown>;
  const nestedError =
    record.error && typeof record.error === "object"
      ? (record.error as Record<string, unknown>)
      : null;
  const nestedData =
    record.data && typeof record.data === "object"
      ? (record.data as Record<string, unknown>)
      : null;
  const nestedDetails =
    record.details && typeof record.details === "object"
      ? (record.details as Record<string, unknown>)
      : null;

  const codes = [
    record.code,
    nestedError?.code,
    nestedData?.code,
    nestedDetails?.code,
  ];

  for (const code of codes) {
    if (typeof code === "string") {
      return code;
    }
  }

  return null;
};

const parseEmbeddedJson = (value: string): unknown | null => {
  const jsonStart = value.indexOf("{");
  const jsonEnd = value.lastIndexOf("}");

  if (jsonStart < 0 || jsonEnd <= jsonStart) {
    return null;
  }

  try {
    return JSON.parse(value.slice(jsonStart, jsonEnd + 1));
  } catch {
    return null;
  }
};

const extractDbCode = async (err: unknown): Promise<string | null> => {
  if (!err) {
    return null;
  }

  const message = err instanceof Error ? err.message : String(err);

  for (const code of CONFLICT_ERROR_CODES) {
    if (message.includes(code)) {
      return code;
    }
  }

  const parsedFromMessage = parseEmbeddedJson(message);
  const codeFromMessage = extractCodeFromPayload(parsedFromMessage);
  if (codeFromMessage) {
    return codeFromMessage;
  }

  const errRecord =
    err && typeof err === "object" ? (err as Record<string, unknown>) : null;
  const codeFromErrorObject = extractCodeFromPayload(errRecord);
  if (codeFromErrorObject) {
    return codeFromErrorObject;
  }

  const contextValue = errRecord?.context;
  const contextRecord =
    contextValue && typeof contextValue === "object"
      ? (contextValue as Record<string, unknown>)
      : null;
  const response = isResponseLike(contextValue)
    ? contextValue
    : isResponseLike(contextRecord?.response)
      ? contextRecord.response
      : null;

  if (response) {
    try {
      const body = await response.clone().json();
      const codeFromBody = extractCodeFromPayload(body);
      if (codeFromBody) {
        return codeFromBody;
      }

      const bodyText = JSON.stringify(body);
      for (const code of CONFLICT_ERROR_CODES) {
        if (bodyText.includes(code)) {
          return code;
        }
      }
      if (CONFLICT_ERROR_MARKERS.some((marker) => bodyText.includes(marker))) {
        return "CONFLICT";
      }
    } catch {
      try {
        const bodyText = await response.clone().text();
        for (const code of CONFLICT_ERROR_CODES) {
          if (bodyText.includes(code)) {
            return code;
          }
        }
        if (
          CONFLICT_ERROR_MARKERS.some((marker) => bodyText.includes(marker))
        ) {
          return "CONFLICT";
        }

        const parsedBody = parseEmbeddedJson(bodyText);
        const codeFromBody = extractCodeFromPayload(parsedBody);
        if (codeFromBody) {
          return codeFromBody;
        }
      } catch {
        // Ignore body parsing issues and keep fallback matching below.
      }
    }
  }

  if (CONFLICT_ERROR_MARKERS.some((marker) => message.includes(marker))) {
    return "CONFLICT";
  }

  return null;
};

const BookingPayment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();
  const { t } = useLanguage();
  const {
    passengerDraft,
    bookingData: memoryIntent,
    completeBooking,
    estimatedPrice: memoryPrice,
  } = useBooking();
  const initializing = useRef(false);
  const completed = useRef(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [conflictError, setConflictError] = useState<string | null>(null);

  // Refresh restores only intent; contact must be re-entered on Details.
  const [bookingData] = useState(
    () =>
      sanitizeBookingData(location.state?.bookingData) ??
      loadBookingSession()?.bookingData ??
      memoryIntent,
  );
  const [estimatedPrice] = useState(() =>
    Number(
      location.state?.estimatedPrice ??
        loadBookingSession()?.estimatedPrice ??
        memoryPrice ??
        0,
    ),
  );

  const luggageSurcharge = Number(location.state?.luggageSurcharge ?? 0);

  const { locationDetails, fetchLocationDetails, isLoading } =
    useLocationDetails();

  const canProceedToPayment = useMemo(() => {
    if (!bookingData) return false;

    const hasPickupId = !!(
      bookingData.pickupLocationId ||
      (locationDetails && locationDetails.pickupId)
    );
    const hasDropoffId = !!(
      bookingData.dropoffLocationId ||
      (locationDetails && locationDetails.dropoffId)
    );

    return hasPickupId && hasDropoffId && (!locationDetails || !isLoading);
  }, [bookingData, locationDetails, isLoading]);

  useEffect(() => {
    if (estimatedPrice) {
      const normalizedPrice = Math.round(Number(estimatedPrice));
    }
  }, [estimatedPrice, location.state]);

  const initializePayment = useCallback(async () => {
    if (!estimatedPrice || !bookingData) {
      throw new Error("Missing booking data or price");
    }

    // Price is in EUROS — the Edge function converts to cents for Stripe
    const normalizedPrice = Math.round(Number(estimatedPrice));
    if (isNaN(normalizedPrice) || normalizedPrice <= 0) {
      throw new Error("Invalid price");
    }

    const pickupDateTime = new Date(`${bookingData.date}T${bookingData.time}`);

    // Calculate service_end_datetime for anti-overlap constraint
    const BOOKING_WINDOW_MS = 7200000; // 2 hours in milliseconds
    let serviceEndDateTime: Date;
    if (
      bookingData.tripType === "round_trip" &&
      bookingData.returnDate &&
      bookingData.returnTime
    ) {
      serviceEndDateTime = new Date(
        `${bookingData.returnDate}T${bookingData.returnTime}`,
      );
    } else {
      serviceEndDateTime = new Date(
        pickupDateTime.getTime() + BOOKING_WINDOW_MS,
      );
    }

    const pickupId =
      bookingData?.pickupLocationId || locationDetails?.pickupId || "";
    const dropoffId =
      bookingData?.dropoffLocationId || locationDetails?.dropoffId || "";

    if (!pickupId || !dropoffId) {
      throw new Error(t.booking.payment.incompleteLocationData);
    }

    const newBookingData = {
      pickup_location_id: pickupId,
      dropoff_location_id: dropoffId,
      pickup_datetime: pickupDateTime.toISOString(),
      service_end_datetime: serviceEndDateTime.toISOString(),
      passengers_count: Number(bookingData.passengers),
      // vehicle_id: assigned later in ERP/dispatch, not at booking time
      flight_number:
        passengerDraft?.flightNumber || bookingData.flight_number || null,
      address_details: memoryIntent?.address_details || null,
      trip_type: bookingData.tripType || "one_way",
      large_luggage_count: Number(bookingData.largeLuggageCount) || 0,
      small_luggage_count: Number(bookingData.smallLuggageCount) || 0,
      customer_name: passengerDraft?.fullName || "",
      customer_email: passengerDraft?.email || "",
      customer_phone: passengerDraft?.phone || "",
      special_instructions: passengerDraft?.specialInstructions || null,
      total_price: normalizedPrice,
    };

    if (
      !newBookingData.customer_name ||
      !newBookingData.customer_email ||
      !newBookingData.customer_phone
    ) {
      throw new Error(t.booking.errors.requiredFields);
    }

    const { data, error } = await supabase.functions.invoke(
      "create-booking-payment",
      {
        body: { bookingData: newBookingData },
      },
    );

    if (error) {
      // Extract HTTP status and structured error body
      const httpStatus =
        error instanceof FunctionsHttpError ? error.context.status : undefined;
      const errorBody =
        data && typeof data === "object"
          ? (data as Record<string, unknown>)
          : null;

      // Check for DB conflicts: HTTP 409 OR dbCode/code indicates conflict
      const isConflict =
        httpStatus === 409 ||
        errorBody?.dbCode === "23P01" ||
        errorBody?.dbCode === "23505" ||
        errorBody?.code === "DB_CONFLICT";

      if (isConflict) {
        throw new ConflictError(
          typeof errorBody?.message === "string"
            ? errorBody.message
            : "This time slot is no longer available. Please choose a different time.",
        );
      }

      throw error;
    }

    if (!data?.client_secret || !data?.booking_id) {
      throw new Error(t.booking.errors.paymentIntentError);
    }

    setBookingId(data.booking_id);
    setClientSecret(data.client_secret);

    return data;
  }, [
    bookingData,
    passengerDraft,
    memoryIntent?.address_details,
    estimatedPrice,
    locationDetails?.pickupId,
    locationDetails?.dropoffId,
    t,
  ]);

  useEffect(() => {
    if (!bookingData || !estimatedPrice) {
      navigate("/booking", { replace: true });
      return;
    }
    if (!passengerDraft) {
      navigate("/booking/details", {
        replace: true,
        state: { bookingData, estimatedPrice, luggageSurcharge },
      });
      return;
    }
    fetchLocationDetails(
      bookingData.pickup as string,
      bookingData.dropoff as string,
    );
  }, [
    bookingData,
    estimatedPrice,
    passengerDraft,
    luggageSurcharge,
    navigate,
    fetchLocationDetails,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (initializing.current || clientSecret) return;

    if (!acceptedTerms) {
      toast({
        title: t.common.error,
        description: t.booking.errors.acceptTerms,
        variant: "destructive",
      });
      return;
    }

    if (!canProceedToPayment) {
      toast({
        title: t.common.error,
        description: t.booking.payment.incompleteLocationData,
        variant: "destructive",
      });

      return;
    }

    try {
      initializing.current = true;
      setIsProcessing(true);
      setConflictError(null);
      await initializePayment();
    } catch (error) {
      initializing.current = false;
      setIsProcessing(false);

      // Handle conflict errors with dedicated UI
      if (error instanceof ConflictError) {
        setConflictError(error.message);
        return;
      }

      // Show toast for all other errors
      toast({
        title: t.common.error,
        description:
          error instanceof Error
            ? error.message
            : t.booking.errors.generalPaymentError,
        variant: "destructive",
      });
    }
  };

  const handlePaymentSuccess = async () => {
    // Stripe's succeeded callback can be repeated; never repeat notification/cleanup.
    if (
      completed.current ||
      !bookingId ||
      !clientSecret ||
      !passengerDraft ||
      !bookingData
    )
      return;
    completed.current = true;
    const notification = {
      customerName: passengerDraft.fullName,
      customerEmail: passengerDraft.email,
      bookingId,
      pickupLocation: locationDetails?.pickup || bookingData.pickup,
      dropoffLocation: locationDetails?.dropoff || bookingData.dropoff,
      pickupDateTime: `${bookingData.date} ${bookingData.time}`,
      passengers: Number(bookingData.passengers),
      vehicleType: bookingData.vehicleType,
      totalPrice: estimatedPrice,
      flightNumber: passengerDraft.flightNumber || bookingData.flight_number,
    };
    completeBooking({
      id: bookingId,
      pickup: publicBookingLocation(bookingData.pickup) ?? "Punto de recogida",
      dropoff: publicBookingLocation(bookingData.dropoff) ?? "Destino",
      date: String(bookingData.date),
      time: String(bookingData.time),
      passengers: Number(bookingData.passengers),
      large_luggage_count: Number(bookingData.largeLuggageCount) || 0,
      small_luggage_count: Number(bookingData.smallLuggageCount) || 0,
      total_price: estimatedPrice,
    });
    navigate("/booking/confirmation", { replace: true });
    try {
      const { error } = await supabase.functions.invoke("send-booking-emails", {
        body: notification,
      });
      if (error) throw new Error("BOOKING_NOTIFICATION_FAILED");
    } catch {
      toast({
        title: t.common.warning,
        description: t.booking.payment.emailWarning,
        variant: "destructive",
      });
    }
  };

  const handlePaymentError = (error: Error) => {
    toast({
      title: t.booking.payment.paymentError,
      description: error.message,
      variant: "destructive",
    });
    setIsProcessing(false);
  };

  if (!bookingData || !estimatedPrice || !passengerDraft) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-6xl py-8 px-4 sm:px-6">
          <BookingProgress currentStep={2} />

          <div className="flex flex-col items-center justify-center mt-12 py-12">
            <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
            <p className="text-lg">{t.booking.payment.loadingLocations}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!locationDetails?.pickupId || !locationDetails?.dropoffId) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-6xl py-8 px-4 sm:px-6">
          <BookingProgress currentStep={2} />

          <div className="flex flex-col items-center justify-center mt-12 py-12">
            <AlertCircle className="h-10 w-10 text-destructive mb-4" />
            <p className="text-lg mb-4">{t.booking.payment.locationError}</p>
            <button
              className="px-4 py-2 bg-primary text-primary-foreground rounded"
              onClick={() => navigate("/booking/details")}
            >
              {t.common.back}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (conflictError) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-6xl py-8 px-4 sm:px-6">
          <BookingProgress currentStep={2} />

          <div className="flex flex-col items-center justify-center mt-12 py-12 max-w-lg mx-auto">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              Time Slot Unavailable
            </h2>
            <p className="text-muted-foreground text-center mb-6">
              {conflictError}
            </p>
            <div className="flex gap-3">
              <button
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                onClick={() => {
                  setConflictError(null);
                  navigate("/booking/details");
                }}
              >
                Change Time Slot
              </button>
              <button
                className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition"
                onClick={() => {
                  setConflictError(null);
                  setIsProcessing(false);
                }}
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const normalizedEstimatedPrice = Math.round(Number(estimatedPrice));

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl py-8 px-4 sm:px-6">
        <BookingProgress currentStep={2} />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left column — Payment form */}
          <div className="lg:col-span-7">
            <h1 className="text-2xl md:text-3xl font-display text-primary mb-6">
              {t.booking.payment.title}
            </h1>

            {!clientSecret ? (
              <TermsAndPayment
                acceptedTerms={acceptedTerms}
                setAcceptedTerms={setAcceptedTerms}
                isProcessing={isProcessing}
                isLocationsLoading={isLoading}
                onSubmit={handleSubmit}
                onBack={() => navigate("/booking/details")}
              />
            ) : (
              <div className="rounded-2xl border border-border bg-white p-5 md:p-6 shadow-sm">
                <h3 className="font-semibold mb-4">
                  {t.booking.payment.cardDetails}
                </h3>
                <StripePaymentForm
                  clientSecret={clientSecret}
                  isProcessing={isProcessing}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  customerName={passengerDraft.fullName}
                  customerEmail={passengerDraft.email}
                  customerPhone={passengerDraft.phone}
                />
              </div>
            )}
          </div>

          {/* Right column — Sticky summary */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Route & schedule summary */}
              <div className="rounded-2xl border border-border bg-white p-5 md:p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-semibold text-secondary">
                  {t.booking.summary?.title || t.booking.priceSummary}
                </h2>

                {/* Route */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        {t.booking.form?.from || t.booking.pickup}
                      </span>
                      <p className="font-medium">
                        {String(
                          locationDetails?.pickup ||
                            bookingData?.pickupLocationName ||
                            bookingData?.pickup ||
                            "",
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        {t.booking.form?.to || t.booking.dropoff}
                      </span>
                      <p className="font-medium">
                        {String(
                          locationDetails?.dropoff ||
                            bookingData?.dropoffLocationName ||
                            bookingData?.dropoff ||
                            "",
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <hr className="border-border" />

                {/* Date, time, passengers */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {bookingData?.date && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{bookingData.date}</span>
                    </div>
                  )}
                  {bookingData?.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{bookingData.time}</span>
                    </div>
                  )}
                  {bookingData?.passengers && (
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary shrink-0" />
                      <span>
                        {bookingData.passengers}{" "}
                        {t.booking.success?.passenger || "pax"}
                      </span>
                    </div>
                  )}
                </div>

                {bookingData?.tripType === "round_trip" && (
                  <>
                    <hr className="border-border" />
                    <p className="text-xs text-muted-foreground">
                      {t.booking.price.roundTripIncluded}
                    </p>
                  </>
                )}

                <hr className="border-border" />

                {/* Price breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t.booking.price?.basePrice || "Base price"}
                    </span>
                    <span>
                      €
                      {(normalizedEstimatedPrice - luggageSurcharge).toFixed(2)}
                    </span>
                  </div>
                  {luggageSurcharge > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t.booking.price.luggageSurcharge}
                      </span>
                      <span>€{luggageSurcharge.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                    <span>{t.booking.price?.total || "Total"}</span>
                    <span className="text-primary">
                      €{normalizedEstimatedPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Trust microcopy */}
              <div className="rounded-2xl border border-border bg-primary/5 p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>
                    {t.hero.fixedPrice} · {t.hero.freeCancellation}
                  </p>
                  <p>
                    {t.trustBar?.securePayment} · {t.hero.support247}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BookingPayment;
