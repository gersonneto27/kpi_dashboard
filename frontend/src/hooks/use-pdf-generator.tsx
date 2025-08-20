import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { usePDFPrep } from "./use-pdf-prep";

interface PDFOptions {
  filename?: string;
  orientation?: "portrait" | "landscape";
  unit?: "pt" | "mm" | "cm" | "in";
  format?: string | number[];
}

export const usePDFGenerator = () => {
  const { addPDFStyles, sanitizeElementForPDF } = usePDFPrep();

  const generatePDFFromElement = async (
    elementId: string,
    options: PDFOptions = {}
  ) => {
    const {
      filename = "relatorio.pdf",
      orientation = "portrait",
      unit = "pt",
      format = "a4",
    } = options;

    try {
      const element = document.getElementById(elementId);
      if (!element) {
        throw new Error(`Elemento com ID "${elementId}" não encontrado`);
      }

      // Adicionar estilos PDF-compatíveis
      const removeStyles = addPDFStyles();

      // Criar elemento sanitizado para PDF
      const clonedElement = sanitizeElementForPDF(element);

      // Posicionar fora da tela
      clonedElement.style.position = "absolute";
      clonedElement.style.left = "-9999px";
      clonedElement.style.top = "0";
      clonedElement.style.width = element.offsetWidth + "px";
      clonedElement.style.zIndex = "-1";

      // Adicionar ao DOM temporariamente
      document.body.appendChild(clonedElement);

      // Aguardar renderização
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Configurar o canvas para alta qualidade
      const canvas = await html2canvas(clonedElement, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#0f172a",
        width: clonedElement.scrollWidth,
        height: clonedElement.scrollHeight,
        logging: false,
        removeContainer: false,
        foreignObjectRendering: false,
        imageTimeout: 30000,
        ignoreElements: (element) => {
          // Ignorar elementos problemáticos
          return (
            element.classList.contains("animate-spin") ||
            element.tagName === "SCRIPT" ||
            element.tagName === "STYLE"
          );
        },
      });

      // Limpar elementos temporários
      document.body.removeChild(clonedElement);
      removeStyles();

      const imgData = canvas.toDataURL("image/png", 0.95);

      // Criar o PDF
      const pdf = new jsPDF({
        orientation,
        unit,
        format,
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Adicionar primeira página
      pdf.addImage(
        imgData,
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight,
        "",
        "FAST"
      );
      heightLeft -= pageHeight;

      // Adicionar páginas adicionais se necessário
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(
          imgData,
          "PNG",
          0,
          position,
          imgWidth,
          imgHeight,
          "",
          "FAST"
        );
        heightLeft -= pageHeight;
      }

      // Baixar o PDF
      pdf.save(filename);

      return { success: true, message: "PDF gerado com sucesso!" };
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Erro desconhecido ao gerar PDF",
      };
    }
  };

  const generateCustomPDF = async (data: any, options: PDFOptions = {}) => {
    const {
      filename = "relatorio-performance.pdf",
      orientation = "portrait",
      unit = "pt",
      format = "a4",
    } = options;

    try {
      const pdf = new jsPDF({
        orientation,
        unit,
        format,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 40;
      let yPosition = margin;

      // Cabeçalho
      pdf.setFontSize(20);
      pdf.setTextColor(59, 130, 246); // blue-500
      pdf.text("Relatório de Performance", margin, yPosition);

      yPosition += 30;
      pdf.setFontSize(12);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        `Gerado em: ${new Date().toLocaleDateString("pt-BR")}`,
        margin,
        yPosition
      );

      yPosition += 40;

      // Métricas resumo
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 0);
      pdf.text("Resumo Executivo", margin, yPosition);

      yPosition += 25;
      pdf.setFontSize(11);

      const metrics = [
        `Total de Parceiros: ${data.totalPartners}`,
        `Performance Média: ${data.averagePerformance}%`,
        `Departamento: ${
          data.department === "all" ? "Todos" : data.department
        }`,
        `Período: ${data.period}`,
      ];

      metrics.forEach((metric) => {
        pdf.text(metric, margin, yPosition);
        yPosition += 20;
      });

      yPosition += 20;

      // Top Performers
      if (data.topPerformers && data.topPerformers.length > 0) {
        pdf.setFontSize(14);
        pdf.setTextColor(34, 197, 94); // green-500
        pdf.text("Top 5 Performers", margin, yPosition);

        yPosition += 25;
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);

        data.topPerformers.forEach((performer: any, index: number) => {
          if (yPosition > pageHeight - 60) {
            pdf.addPage();
            yPosition = margin;
          }

          const text = `${index + 1}. ${
            performer.partner_name
          } - ${performer.current_performance.toFixed(1)}% (${
            performer.department
          })`;
          pdf.text(text, margin, yPosition);
          yPosition += 15;
        });

        yPosition += 20;
      }

      // Low Performers
      if (data.lowPerformers && data.lowPerformers.length > 0) {
        if (yPosition > pageHeight - 120) {
          pdf.addPage();
          yPosition = margin;
        }

        pdf.setFontSize(14);
        pdf.setTextColor(239, 68, 68); // red-500
        pdf.text("Parceiros que Necessitam Atenção", margin, yPosition);

        yPosition += 25;
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);

        data.lowPerformers.forEach((performer: any, index: number) => {
          if (yPosition > pageHeight - 60) {
            pdf.addPage();
            yPosition = margin;
          }

          const text = `${index + 1}. ${
            performer.partner_name
          } - ${performer.current_performance.toFixed(1)}% (${
            performer.department
          })`;
          pdf.text(text, margin, yPosition);
          yPosition += 15;
        });
      }

      // Rodapé
      const totalPages = (pdf as any).internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.setTextColor(150, 150, 150);
        pdf.text(
          `Página ${i} de ${totalPages}`,
          pageWidth - margin - 50,
          pageHeight - 20
        );
        pdf.text(
          "Dashboard v1 - Relatório de Performance",
          margin,
          pageHeight - 20
        );
      }

      pdf.save(filename);

      return { success: true, message: "PDF gerado com sucesso!" };
    } catch (error) {
      console.error("Erro ao gerar PDF customizado:", error);
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Erro desconhecido ao gerar PDF",
      };
    }
  };

  return {
    generatePDFFromElement,
    generateCustomPDF,
  };
};
