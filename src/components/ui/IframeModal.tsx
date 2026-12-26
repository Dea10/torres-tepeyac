"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * Contenido externo (iframe) a pantalla completa, sobre todo el sitio.
 * Montarlo fuera de PageShell: su transform rompería el position: fixed.
 */
export default function IframeModal({ url, onClose }: { url: string; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-black"
    >
      <iframe
        src={url}
        className="absolute inset-x-0 bottom-0 top-14 w-full h-[calc(100%-3.5rem)]"
        style={{ border: 0 }}
        allow="autoplay; fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
        allowFullScreen
      />
      {/* Franja superior para la X, sin tapar los controles del contenido */}
      <button
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute top-3 right-4 p-2 text-white transition-opacity hover:opacity-70"
      >
        <X size={22} />
      </button>
    </motion.div>
  );
}
