import React, { useState } from 'react';
import { InvoiceEditor } from './components/InvoiceEditor';
import { InvoicePreview } from './components/InvoicePreview';
import { generatePDF } from './utils/pdf';
import { Download, FileText, Printer } from 'lucide-react';

const initialData = {
  invoiceNumber: 'INV-2023-001',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  currency: 'USD',
  taxRate: 10,
  sender: {
    name: 'Your Company',
    email: 'company@example.com',
    address: '123 Business St',
    city: 'New York',
    state: 'NY',
    zip: '10001'
  },
  recipient: {
    name: 'Client Name',
    email: 'client@example.com',
    address: '456 Client Ave',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001'
  },
  items: [
    { id: '1', description: 'Web Development Services', quantity: 1, rate: 1500 },
    { id: '2', description: 'Domain Hosting (1 Year)', quantity: 1, rate: 120 }
  ],
  notes: 'Payment is due within 7 days. Thank you for your business!'
};

function App() {
  const [data, setData] = useState(initialData);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const scaleWrapper = document.getElementById('invoice-preview')?.parentElement;
      if (scaleWrapper) {
        const originalTransform = scaleWrapper.style.transform;
        scaleWrapper.style.transform = 'scale(1)';
        
        await new Promise(resolve => setTimeout(resolve, 500));
        await generatePDF('invoice-preview', `Invoice-${data.invoiceNumber}`);
        
        scaleWrapper.style.transform = originalTransform;
      } else {
        await generatePDF('invoice-preview', `Invoice-${data.invoiceNumber}`);
      }
    } catch (error) {
      console.error('PDF download error:', error);
      alert('Failed to download PDF');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      
      {/* Header */}
      <header className="bg-gray-900 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Invoice Builder</h1>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <Printer size={18} />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button 
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download size={18} />
              <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-7xl p-4 md:p-8">
        <div className="flex flex-col xl:flex-row gap-8 items-start">
          
          {/* Left Column: Editor */}
          <div className="w-full xl:w-[45%] flex flex-col gap-6 no-print">
            <InvoiceEditor data={data} onChange={setData} />
          </div>

          {/* Right Column: Preview */}
          <div className="w-full xl:w-[55%] flex justify-center">
            <div className="print-container overflow-x-auto w-full flex justify-center pb-12">
              <div className="min-w-fit origin-top transform scale-[0.85] md:scale-100 xl:scale-[0.9] 2xl:scale-100 transition-transform">
                <InvoicePreview data={data} id="invoice-preview" />
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Print Styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body, html { background: white; margin: 0; padding: 0; }
          .print-container { 
            width: 100%; 
            position: absolute; 
            top: 0; 
            left: 0;
            display: block; 
            padding: 0;
            margin: 0;
          }
          #invoice-preview {
            box-shadow: none;
            margin: 0;
            padding: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default App;