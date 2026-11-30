import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import brand from "./tailwind.config";

const repo = dirname(fileURLToPath(import.meta.url));
const root = resolve(repo, "disney");
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

// Separate entry and output: never inherit the root HTML, env, PWA or public tree.
export default defineConfig({
  root,
  base: "/",
  publicDir: false,
  envDir: root,
  envPrefix: "DISNEY_PUBLIC_",
  css: {
    postcss: {
      plugins: [tailwindcss({ ...brand, content: [resolve(root, "**/*.{html,ts,tsx}")] }), autoprefixer()],
    },
  },
  build: {
    outDir: resolve(repo, "dist-disney"),
    emptyOutDir: true,
    sourcemap: false,
  },
  plugins: [{
    name: "disney-entry-isolation",
    generateBundle(_options, bundle) {
      // Fail on any runtime module outside this entry, React and brand CSS/fonts.
      for (const output of Object.values(bundle)) {
        if (output.type !== "chunk") continue;
        for (const raw of Object.keys(output.modules)) {
          const id = raw.replace(/^\0/, "").split("?")[0].replaceAll("\\", "/");
          const allowed = id.startsWith(`${root}/`) ||
            id === resolve(repo, "src/index.css") ||
            /\/node_modules\/(react|react-dom|scheduler|@fontsource|@fontsource-variable)\//.test(id) ||
            raw === "\0commonjsHelpers.js" || raw.startsWith("\0vite/");
          if (!allowed) this.error("DISNEY_UNAPPROVED_RUNTIME_MODULE");
        }
      }
      // Artifact only; no hosting setting is changed by generating this file.
      this.emitFile({
        type: "asset", fileName: ".htaccess",
        source: `<IfModule mod_headers.c>\nHeader always set Content-Security-Policy "${csp}"\nHeader always set Referrer-Policy "no-referrer"\nHeader always set X-Content-Type-Options "nosniff"\n<FilesMatch "\\.html$">\nHeader always set Cache-Control "no-store"\n</FilesMatch>\n</IfModule>\n`,
      });
    },
  }],
});
