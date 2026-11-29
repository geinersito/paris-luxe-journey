import { ReactNode, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { useBooking } from "@/contexts/BookingContext";
import { loadBookingSession } from "@/lib/bookingSession";

interface RequireBookingDataProps {
  children: ReactNode;
}

export const RequireBookingData = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const location = useLocation();
  const { bookingData, estimatedPrice, priceTimestamp, updateBookingData } =
    useBooking();
  const isConfirmationRoute = location.pathname === "/booking/confirmation";

  // Añadir logs para depuración

  // Obtener datos de la navegación
  const navigationBookingData = location.state?.bookingData;
  const navigationPrice = location.state?.estimatedPrice; // Añadir esta línea
  const sessionSnapshot = loadBookingSession();
  const sessionBookingData = sessionSnapshot?.bookingData;

  // Efecto para actualizar el contexto con los datos de navegación si existen
  useEffect(() => {
    const processNavigationData = async () => {
      if (isConfirmationRoute) return;
      if (navigationBookingData && !bookingData) {
        // Asegurarnos de que los datos de reserva incluyan la información correcta sobre el precio
        const updatedBookingData = {
          ...navigationBookingData,
          // Si no hay un precio base explícito, usar el precio estimado
          basePrice: navigationBookingData.basePrice || navigationPrice,
          // Calcular el recargo por maletas si no está incluido
          luggageSurcharge:
            navigationBookingData.luggageSurcharge ||
            (() => {
              const largeLuggage =
                Number(navigationBookingData.largeLuggageCount) || 0;
              // El precio base incluye 1 maleta grande
              const extraLargeLuggage = Math.max(0, largeLuggage - 1);
              return extraLargeLuggage * 10; // 10€ por maleta grande adicional
            })(),
        };

        try {
          // Actualizar el contexto con los datos de la navegación
          await updateBookingData(updatedBookingData);
        } catch {
          console.error("BOOKING_CONTEXT_UPDATE_FAILED");
        }
      }
    };

    processNavigationData();
  }, [
    isConfirmationRoute,
    navigationBookingData,
    navigationPrice,
    bookingData,
    updateBookingData,
  ]); // Añadir navigationPrice a las dependencias

  // Modificar la verificación para ser más permisiva
  // Si hay datos en la navegación, permitir el acceso incluso si el contexto aún no está actualizado
  if (!bookingData && !navigationBookingData && !sessionBookingData) {
    if (isConfirmationRoute) {
      return <>{children}</>;
    }
    toast({
      title: t.common.error,
      description: t.booking.errors.selectLocations,
      variant: "destructive",
    });
    return <Navigate to="/booking" replace />;
  }

  // Check if price is stale (older than 30 minutes)
  const now = Date.now();
  const PRICE_STALE_THRESHOLD = 30 * 60 * 1000; // 30 minutes

  if (
    !isConfirmationRoute &&
    priceTimestamp &&
    now - priceTimestamp > PRICE_STALE_THRESHOLD
  ) {
    toast({
      title: t.common.warning,
      description: t.booking.errors.priceStale,
      variant: "destructive",
    });
    return <Navigate to="/booking" replace />;
  }
  return <>{children}</>;
};
