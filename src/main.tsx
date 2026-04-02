import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "../node_modules/leaflet/dist/leaflet.css";
import "./core/styles/index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/features/_root/app";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 1. Inisialisasi Client dengan config "Anti-Refetch" untuk TV Dashboard
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,           // Data dianggap fresh selamanya (kecuali F5)
      gcTime: 1000 * 60 * 60 * 24,   // Simpan di memori 24 jam
      refetchOnWindowFocus: false,   // Jangan fetch ulang saat tab fokus
      refetchOnMount: false,         // Jangan fetch ulang saat komponen muncul lagi
      refetchOnReconnect: false,     // Jangan fetch ulang saat internet nyambung lagi
      retry: false,                  // Jangan coba lagi jika gagal (opsional)
    },
  },
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
