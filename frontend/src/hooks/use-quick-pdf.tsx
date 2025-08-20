import { useCallback } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ReportData {
  title: string;
  metrics: Array<{
    label: string;
    value: string | number;
    trend?: string;
  }>;
  charts?: Array<{
    title: string;
    data: any[];
  }>;
}

export const useQuickPDFGenerator = () => {
  const generateQuickPDF = useCallback(async (reportData: ReportData) => {
    try {
      // Criar PDF
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;

      // Header
      pdf.setFontSize(24);
      pdf.setTextColor(30, 41, 59); // slate-800
      pdf.text(reportData.title, 20, yPosition);
      yPosition += 15;

      // Data e hora
      pdf.setFontSize(10);
      pdf.setTextColor(100, 116, 139); // slate-500
      pdf.text(
        `Gerado em: ${new Date().toLocaleString("pt-BR")}`,
        20,
        yPosition
      );
      yPosition += 20;

      // Métricas principais
      if (reportData.metrics.length > 0) {
        pdf.setFontSize(16);
        pdf.setTextColor(51, 65, 85); // slate-700
        pdf.text("Resumo Executivo", 20, yPosition);
        yPosition += 10;

        reportData.metrics.forEach((metric, index) => {
          if (yPosition > pageHeight - 30) {
            pdf.addPage();
            yPosition = 20;
          }

          pdf.setFontSize(12);
          pdf.setTextColor(30, 41, 59);
          pdf.text(`${metric.label}: ${metric.value}`, 25, yPosition);

          if (metric.trend) {
            pdf.setTextColor(34, 197, 94); // green-500
            pdf.text(`(${metric.trend})`, 120, yPosition);
          }

          yPosition += 8;
        });
        yPosition += 10;
      }

      // Capturar gráficos se existirem
      const chartElements = document.querySelectorAll("[data-chart]");
      for (let i = 0; i < chartElements.length; i++) {
        const chartElement = chartElements[i] as HTMLElement;

        if (yPosition > pageHeight - 80) {
          pdf.addPage();
          yPosition = 20;
        }

        try {
          // Configurar o elemento para captura
          const originalBackground = chartElement.style.backgroundColor;
          chartElement.style.backgroundColor = "#ffffff";

          const canvas = await html2canvas(chartElement, {
            backgroundColor: "#ffffff",
            scale: 2,
            logging: false,
            useCORS: true,
            allowTaint: true,
            foreignObjectRendering: true,
          });

          // Restaurar background original
          chartElement.style.backgroundColor = originalBackground;

          const imgData = canvas.toDataURL("image/png");
          const imgWidth = pageWidth - 40;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;

          // Adicionar título do gráfico se disponível
          const chartTitle = chartElement.getAttribute("data-chart-title");
          if (chartTitle) {
            pdf.setFontSize(14);
            pdf.setTextColor(51, 65, 85);
            pdf.text(chartTitle, 20, yPosition);
            yPosition += 10;
          }

          pdf.addImage(imgData, "PNG", 20, yPosition, imgWidth, imgHeight);
          yPosition += imgHeight + 15;
        } catch (error) {
          console.warn("Erro ao capturar gráfico:", error);
        }
      }

      // Footer
      const totalPages = pdf.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.setTextColor(156, 163, 175); // gray-400
        pdf.text(
          `Página ${i} de ${totalPages}`,
          pageWidth - 40,
          pageHeight - 10
        );
      }

      // Download do PDF
      const fileName = `${reportData.title
        .toLowerCase()
        .replace(/\s+/g, "-")}-${Date.now()}.pdf`;
      pdf.save(fileName);

      return { success: true, fileName };
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido",
      };
    }
  }, []);

  return { generateQuickPDF };
};
