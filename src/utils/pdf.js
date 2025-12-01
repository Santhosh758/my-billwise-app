import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId = 'invoice-preview', fileName = 'invoice') => {
  try {
    const element = document.getElementById(elementId);
    
    if (!element) {
      alert('Invoice element not found!');
      return;
    }

    const scaleWrapper = element.parentElement;
    const originalTransform = scaleWrapper?.style.transform || '';
    
    if (scaleWrapper) {
      scaleWrapper.style.transform = 'scale(1)';
    }

    await new Promise(resolve => setTimeout(resolve, 500));

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      allowTaint: true,
      foreignObjectRendering: true,
      windowHeight: element.scrollHeight,
      windowWidth: element.scrollWidth,
      imageTimeout: 5000,
      removeContainer: true,
    });

    if (scaleWrapper) {
      scaleWrapper.style.transform = originalTransform;
    }

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    
    const pdfWidth = 210;
    const pdfHeight = 297;
    const margin = 5;
    
    const pdfImgWidth = pdfWidth - (margin * 2);
    const pdfImgHeight = (imgProps.height * pdfImgWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', margin, margin, pdfImgWidth, pdfImgHeight);

    if (pdfImgHeight > pdfHeight - (margin * 2)) {
      let heightLeft = pdfImgHeight - (pdfHeight - (margin * 2));
      let position = 0;

      while (heightLeft > 0) {
        position = heightLeft - pdfImgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, pdfImgWidth, pdfImgHeight);
        heightLeft -= pdfHeight;
      }
    }

    pdf.save(`${fileName}.pdf`);
    
  } catch (error) {
    console.error('PDF generation error:', error);
    alert('Failed to generate PDF. Please try again.');
  }
};