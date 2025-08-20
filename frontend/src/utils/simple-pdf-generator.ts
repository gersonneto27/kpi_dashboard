import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generateSimplePDF = async (elementId: string, filename: string = 'relatorio.pdf') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Elemento com ID "${elementId}" não encontrado`);
    }

    // Criar um estilo temporário que força RGB
    const tempStyle = document.createElement('style');
    tempStyle.id = 'temp-pdf-style';
    tempStyle.innerHTML = `
      #${elementId} * {
        color: rgb(255, 255, 255) !important;
        background-color: transparent !important;
        border-color: rgb(55, 65, 81) !important;
      }
      
      #${elementId} {
        background-color: rgb(15, 23, 42) !important;
      }
      
      #${elementId} .bg-gray-950 { background-color: rgb(15, 23, 42) !important; }
      #${elementId} .bg-gray-900 { background-color: rgb(17, 24, 39) !important; }
      #${elementId} .bg-gray-800 { background-color: rgb(31, 41, 55) !important; }
      #${elementId} .bg-gray-700 { background-color: rgb(55, 65, 81) !important; }
      
      #${elementId} .text-blue-400 { color: rgb(96, 165, 250) !important; }
      #${elementId} .text-green-400 { color: rgb(74, 222, 128) !important; }
      #${elementId} .text-red-400 { color: rgb(248, 113, 113) !important; }
      #${elementId} .text-yellow-400 { color: rgb(251, 191, 36) !important; }
      #${elementId} .text-purple-400 { color: rgb(196, 181, 253) !important; }
      #${elementId} .text-orange-400 { color: rgb(251, 146, 60) !important; }
      #${elementId} .text-emerald-400 { color: rgb(52, 211, 153) !important; }
      
      #${elementId} .bg-blue-600 { background-color: rgb(37, 99, 235) !important; }
      #${elementId} .bg-green-600 { background-color: rgb(22, 163, 74) !important; }
      #${elementId} .bg-red-600 { background-color: rgb(220, 38, 38) !important; }
      #${elementId} .bg-yellow-600 { background-color: rgb(202, 138, 4) !important; }
      #${elementId} .bg-purple-600 { background-color: rgb(147, 51, 234) !important; }
      #${elementId} .bg-orange-600 { background-color: rgb(234, 88, 12) !important; }
      
      #${elementId} [class*="bg-"][class*="/20"] {
        opacity: 0.2 !important;
      }
      
      #${elementId} .animate-spin {
        animation: none !important;
      }
      
      #${elementId} svg {
        color: inherit !important;
        fill: currentColor !important;
      }
    `;
    
    // Adicionar o estilo
    document.head.appendChild(tempStyle);
    
    // Aguardar um momento para os estilos serem aplicados
    await new Promise(resolve => setTimeout(resolve, 500));

    // Configurar html2canvas com configurações mais simples
    const canvas = await html2canvas(element, {
      scale: 1.5, // Reduzir scale para evitar problemas de memória
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#0f172a',
      logging: false,
      imageTimeout: 0, // Desabilitar timeout de imagem
      removeContainer: false,
      foreignObjectRendering: false,
      width: element.scrollWidth,
      height: element.scrollHeight,
      windowWidth: window.innerWidth,
      windowHeight: window.innerHeight,
      scrollX: 0,
      scrollY: 0,
    });

    // Remover o estilo temporário
    document.head.removeChild(tempStyle);

    // Criar PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.8); // Usar JPEG com qualidade menor
    const imgWidth = 210; // A4 width
    const pageHeight = 295; // A4 height
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    // Primeira página
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Páginas adicionais
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Salvar
    pdf.save(filename);

    return { success: true, message: 'PDF gerado com sucesso!' };
  } catch (error) {
    console.error('Erro detalhado ao gerar PDF:', error);
    return { 
      success: false, 
      message: `Erro ao gerar PDF: ${error instanceof Error ? error.message : 'Erro desconhecido'}` 
    };
  }
};
