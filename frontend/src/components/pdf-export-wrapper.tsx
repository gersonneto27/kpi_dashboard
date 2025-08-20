"use client";

import { forwardRef, HTMLAttributes } from "react";

interface PDFExportWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  exportId?: string;
}

export const PDFExportWrapper = forwardRef<
  HTMLDivElement,
  PDFExportWrapperProps
>(({ children, exportId, className = "", ...props }, ref) => {
  return (
    <div
      ref={ref}
      id={exportId}
      className={`pdf-safe ${className}`}
      {...props}
      style={{
        // Garantir cores RGB para compatibilidade
        color: "rgb(255, 255, 255)",
        backgroundColor: "rgb(15, 23, 42)",
        ...props.style,
      }}
    >
      <style jsx>{`
        .pdf-safe {
          /* Reset de cores para PDF */
          --gray-950: rgb(15, 23, 42);
          --gray-900: rgb(17, 24, 39);
          --gray-800: rgb(31, 41, 55);
          --gray-700: rgb(55, 65, 81);
          --gray-600: rgb(75, 85, 99);
          --gray-500: rgb(107, 114, 128);
          --gray-400: rgb(156, 163, 175);
          --gray-300: rgb(209, 213, 219);
          --gray-200: rgb(229, 231, 235);
          --gray-100: rgb(243, 244, 246);
          --white: rgb(255, 255, 255);

          /* Cores dos temas */
          --blue-600: rgb(37, 99, 235);
          --blue-500: rgb(59, 130, 246);
          --blue-400: rgb(96, 165, 250);

          --green-600: rgb(22, 163, 74);
          --green-500: rgb(34, 197, 94);
          --green-400: rgb(74, 222, 128);

          --red-600: rgb(220, 38, 38);
          --red-500: rgb(239, 68, 68);
          --red-400: rgb(248, 113, 113);

          --yellow-600: rgb(202, 138, 4);
          --yellow-500: rgb(234, 179, 8);
          --yellow-400: rgb(251, 191, 36);

          --purple-600: rgb(147, 51, 234);
          --purple-500: rgb(168, 85, 247);
          --purple-400: rgb(196, 181, 253);

          --orange-600: rgb(234, 88, 12);
          --orange-500: rgb(249, 115, 22);
          --orange-400: rgb(251, 146, 60);

          --emerald-600: rgb(5, 150, 105);
          --emerald-500: rgb(16, 185, 129);
          --emerald-400: rgb(52, 211, 153);
        }

        /* Forçar RGB em todas as cores */
        .pdf-safe *,
        .pdf-safe *::before,
        .pdf-safe *::after {
          color: inherit !important;
        }

        .pdf-safe .bg-gray-950 {
          background-color: var(--gray-950) !important;
        }
        .pdf-safe .bg-gray-900 {
          background-color: var(--gray-900) !important;
        }
        .pdf-safe .bg-gray-800 {
          background-color: var(--gray-800) !important;
        }
        .pdf-safe .bg-gray-700 {
          background-color: var(--gray-700) !important;
        }

        .pdf-safe .text-white {
          color: var(--white) !important;
        }
        .pdf-safe .text-gray-300 {
          color: var(--gray-300) !important;
        }
        .pdf-safe .text-gray-400 {
          color: var(--gray-400) !important;
        }

        .pdf-safe .text-blue-400 {
          color: var(--blue-400) !important;
        }
        .pdf-safe .text-green-400 {
          color: var(--green-400) !important;
        }
        .pdf-safe .text-red-400 {
          color: var(--red-400) !important;
        }
        .pdf-safe .text-yellow-400 {
          color: var(--yellow-400) !important;
        }
        .pdf-safe .text-purple-400 {
          color: var(--purple-400) !important;
        }
        .pdf-safe .text-orange-400 {
          color: var(--orange-400) !important;
        }
        .pdf-safe .text-emerald-400 {
          color: var(--emerald-400) !important;
        }

        .pdf-safe .bg-blue-600 {
          background-color: var(--blue-600) !important;
        }
        .pdf-safe .bg-green-600 {
          background-color: var(--green-600) !important;
        }
        .pdf-safe .bg-red-600 {
          background-color: var(--red-600) !important;
        }
        .pdf-safe .bg-yellow-600 {
          background-color: var(--yellow-600) !important;
        }
        .pdf-safe .bg-purple-600 {
          background-color: var(--purple-600) !important;
        }
        .pdf-safe .bg-orange-600 {
          background-color: var(--orange-600) !important;
        }

        .pdf-safe .border-gray-800 {
          border-color: var(--gray-800) !important;
        }
        .pdf-safe .border-gray-700 {
          border-color: var(--gray-700) !important;
        }

        /* Desabilitar animações para PDF */
        .pdf-safe [class*="animate-"] {
          animation: none !important;
          transition: none !important;
        }

        .pdf-safe .animate-spin {
          animation: none !important;
        }

        /* Garantir que SVGs sejam renderizados corretamente */
        .pdf-safe svg {
          color: inherit !important;
          fill: currentColor !important;
        }
      `}</style>
      {children}
    </div>
  );
});

PDFExportWrapper.displayName = "PDFExportWrapper";
