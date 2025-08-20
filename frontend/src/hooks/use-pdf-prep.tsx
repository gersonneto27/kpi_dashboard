import { useCallback } from "react";

export const usePDFPrep = () => {
  const prepareDOMForPDF = useCallback(() => {
    // Criar estilos CSS compatíveis com html2canvas
    const pdfCompatibleStyles = `
      .pdf-export * {
        color: rgb(255, 255, 255) !important;
      }
      
      .pdf-export .bg-gray-950 {
        background-color: rgb(15, 23, 42) !important;
      }
      
      .pdf-export .bg-gray-900 {
        background-color: rgb(17, 24, 39) !important;
      }
      
      .pdf-export .bg-gray-800 {
        background-color: rgb(31, 41, 55) !important;
      }
      
      .pdf-export .text-white {
        color: rgb(255, 255, 255) !important;
      }
      
      .pdf-export .text-gray-300 {
        color: rgb(209, 213, 219) !important;
      }
      
      .pdf-export .text-gray-400 {
        color: rgb(156, 163, 175) !important;
      }
      
      .pdf-export .text-blue-400 {
        color: rgb(96, 165, 250) !important;
      }
      
      .pdf-export .text-green-400 {
        color: rgb(74, 222, 128) !important;
      }
      
      .pdf-export .text-red-400 {
        color: rgb(248, 113, 113) !important;
      }
      
      .pdf-export .text-yellow-400 {
        color: rgb(251, 191, 36) !important;
      }
      
      .pdf-export .text-purple-400 {
        color: rgb(196, 181, 253) !important;
      }
      
      .pdf-export .text-orange-400 {
        color: rgb(251, 146, 60) !important;
      }
      
      .pdf-export .text-emerald-400 {
        color: rgb(52, 211, 153) !important;
      }
      
      .pdf-export .border-gray-800 {
        border-color: rgb(31, 41, 55) !important;
      }
      
      .pdf-export .border-gray-700 {
        border-color: rgb(55, 65, 81) !important;
      }
      
      .pdf-export .bg-blue-600 {
        background-color: rgb(37, 99, 235) !important;
      }
      
      .pdf-export .bg-green-600 {
        background-color: rgb(22, 163, 74) !important;
      }
      
      .pdf-export .bg-red-600 {
        background-color: rgb(220, 38, 38) !important;
      }
      
      .pdf-export .bg-yellow-600 {
        background-color: rgb(202, 138, 4) !important;
      }
      
      .pdf-export .bg-purple-600 {
        background-color: rgb(147, 51, 234) !important;
      }
      
      .pdf-export .bg-orange-600 {
        background-color: rgb(234, 88, 12) !important;
      }
      
      /* Evitar problemas com gradientes */
      .pdf-export [class*="bg-gradient"] {
        background: rgb(17, 24, 39) !important;
      }
      
      /* Forçar cores sólidas para badges */
      .pdf-export .bg-green-600\\/20 {
        background-color: rgba(22, 163, 74, 0.2) !important;
      }
      
      .pdf-export .bg-red-600\\/20 {
        background-color: rgba(220, 38, 38, 0.2) !important;
      }
      
      .pdf-export .bg-yellow-600\\/20 {
        background-color: rgba(202, 138, 4, 0.2) !important;
      }
      
      /* SVG icons fixes */
      .pdf-export svg {
        color: inherit !important;
        fill: currentColor !important;
      }
    `;

    return pdfCompatibleStyles;
  }, []);

  const addPDFStyles = useCallback(() => {
    const existingStyle = document.getElementById("pdf-export-styles");
    if (existingStyle) {
      return () => {}; // Já existe
    }

    const styleElement = document.createElement("style");
    styleElement.id = "pdf-export-styles";
    styleElement.textContent = prepareDOMForPDF();
    document.head.appendChild(styleElement);

    // Retorna função de cleanup
    return () => {
      const element = document.getElementById("pdf-export-styles");
      if (element) {
        document.head.removeChild(element);
      }
    };
  }, [prepareDOMForPDF]);

  const sanitizeElementForPDF = useCallback((element: HTMLElement) => {
    // Clonar o elemento
    const clonedElement = element.cloneNode(true) as HTMLElement;

    // Adicionar classe para estilos PDF
    clonedElement.classList.add("pdf-export");

    // Remover animações que podem causar problemas
    const animatedElements =
      clonedElement.querySelectorAll('[class*="animate"]');
    animatedElements.forEach((el) => {
      el.classList.forEach((className) => {
        if (className.includes("animate")) {
          el.classList.remove(className);
        }
      });
    });

    // Converter cores CSS modernas para RGB
    const allElements = clonedElement.querySelectorAll("*");
    allElements.forEach((el: any) => {
      if (el.style) {
        // Substituir oklch, hsl, etc. por rgb
        if (
          el.style.color &&
          (el.style.color.includes("oklch") || el.style.color.includes("hsl"))
        ) {
          el.style.color = "rgb(255, 255, 255)";
        }
        if (
          el.style.backgroundColor &&
          (el.style.backgroundColor.includes("oklch") ||
            el.style.backgroundColor.includes("hsl"))
        ) {
          el.style.backgroundColor = "rgb(17, 24, 39)";
        }
        if (
          el.style.borderColor &&
          (el.style.borderColor.includes("oklch") ||
            el.style.borderColor.includes("hsl"))
        ) {
          el.style.borderColor = "rgb(55, 65, 81)";
        }
      }
    });

    return clonedElement;
  }, []);

  return {
    addPDFStyles,
    sanitizeElementForPDF,
    prepareDOMForPDF,
  };
};
