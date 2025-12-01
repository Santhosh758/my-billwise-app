import React from 'react';
import { calculateSubtotal, calculateTax, formatCurrency } from '../utils/format';

export const InvoicePreview = ({ data, id }) => {
  const subtotal = calculateSubtotal(data.items);
  const tax = calculateTax(subtotal, data.taxRate);
  const total = subtotal + tax;

  return (
    <div id={id} className="bg-white p-8 md:p-12 shadow-2xl mx-auto w-full max-w-[210mm] min-h-[297mm] relative text-sm md:text-base">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 tracking-tight">INVOICE</h1>
          <p className="text-gray-500 mt-1">#{data.invoiceNumber || '001'}</p>
        </div>
        <div className="text-right">
          <h2 className="font-bold text-xl text-gray-800">{data.sender.name || 'Your Company'}</h2>
          <div className="text-gray-500 text-sm mt-2 space-y-1">
            <p>{data.sender.email}</p>
            <p>{data.sender.address}</p>
            <p>{data.sender.city} {data.sender.zip}</p>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="flex justify-between mb-12 border-t border-b border-gray-100 py-6">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Bill To</h3>
          <div className="text-gray-800 font-medium">
            <p className="text-lg font-bold">{data.recipient.name || 'Client Name'}</p>
            <p className="text-gray-600 font-normal">{data.recipient.email}</p>
            <p className="text-gray-600 font-normal">{data.recipient.address}</p>
            <p className="text-gray-600 font-normal">{data.recipient.city} {data.recipient.zip}</p>
          </div>
        </div>
        <div className="text-right space-y-3">
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Date</h3>
            <p className="font-semibold text-gray-800">{data.date}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Due Date</h3>
            <p className="font-semibold text-gray-800">{data.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-12">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-100">
              <th className="py-3 font-bold text-gray-600 uppercase text-xs w-1/2">Description</th>
              <th className="py-3 font-bold text-gray-600 uppercase text-xs text-center">Qty</th>
              <th className="py-3 font-bold text-gray-600 uppercase text-xs text-right">Rate</th>
              <th className="py-3 font-bold text-gray-600 uppercase text-xs text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-gray-600">
            {data.items.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-400 italic">
                  No items added yet.
                </td>
              </tr>
            )}
            {data.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-50 last:border-0">
                <td className="py-4 font-medium">{item.description || 'Item Name'}</td>
                <td className="py-4 text-center">{item.quantity}</td>
                <td className="py-4 text-right">{formatCurrency(item.rate, data.currency)}</td>
                <td className="py-4 text-right font-semibold">
                  {formatCurrency(item.quantity * item.rate, data.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-1/2 md:w-1/3 space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium">{formatCurrency(subtotal, data.currency)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax ({data.taxRate}%)</span>
            <span className="font-medium">{formatCurrency(tax, data.currency)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold text-gray-800 border-t-2 border-gray-100 pt-3">
            <span>Total</span>
            <span className="text-blue-600">{formatCurrency(total, data.currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {data.notes && (
        <div className="border-t border-gray-100 pt-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Notes</h3>
          <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">{data.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="absolute bottom-12 left-12 right-12 text-center text-gray-400 text-xs">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
};