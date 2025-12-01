import React from 'react';
import { Trash2 } from 'lucide-react';

export const InvoiceItemRow = ({ item, onChange, onDelete }) => {
  return (
    <div className="flex gap-2 items-end bg-gray-50 p-2 rounded">
      <div className="flex-1">
        <label className="text-xs text-gray-600">Description</label>
        <input className="w-full p-2 border" value={item.description} onChange={e => onChange('description', e.target.value)} />
      </div>
      <div className="w-20">
        <label className="text-xs text-gray-600">Qty</label>
        <input className="w-full p-2 border" type="number" value={item.quantity} onChange={e => onChange('quantity', Number(e.target.value) || 0)} />
      </div>
      <div className="w-28">
        <label className="text-xs text-gray-600">Rate</label>
        <input className="w-full p-2 border" type="number" value={item.rate} onChange={e => onChange('rate', Number(e.target.value) || 0)} />
      </div>
      <div className="flex items-center">
        <button onClick={onDelete} className="p-2 bg-red-600 text-white rounded" title="Delete item"><Trash2 size={14} /></button>
      </div>
    </div>
  );
};