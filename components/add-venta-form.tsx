'use client';

import { useState } from 'react';
import { dataService } from '@/lib/data-service';

interface AddVentaFormProps {
  onSuccess: () => void;
}

export function AddVentaForm({ onSuccess }: AddVentaFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [placa, setPlaca] = useState('');
  const [combustible, setCombustible] = useState('Gasolina');
  const [litros, setLitros] = useState('');
  const [precioLitro, setPrecioLitro] = useState('2.50');
  const [loading, setLoading] = useState(false);

  const total = litros ? (parseFloat(litros) * parseFloat(precioLitro)).toFixed(2) : '0.00';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!placa || !litros) return;

    setLoading(true);
    const venta = await dataService.createVenta({
      surtidor_id: 1,
      placa,
      combustible,
      litros: parseFloat(litros),
      precio_litro: parseFloat(precioLitro),
      total: parseFloat(total)
    });

    if (venta) {
      setPlaca('');
      setLitros('');
      setIsOpen(false);
      onSuccess();
    }
    setLoading(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition"
      >
        Agregar Venta
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Registrar Nueva Venta</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Placa</label>
            <input
              type="text"
              value={placa}
              onChange={(e) => setPlaca(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-orange-500"
              placeholder="ABC123"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Combustible</label>
            <select
              value={combustible}
              onChange={(e) => setCombustible(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-orange-500"
            >
              <option>Gasolina</option>
              <option>Diesel</option>
              <option>GLP</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Litros</label>
            <input
              type="number"
              step="0.01"
              value={litros}
              onChange={(e) => setLitros(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-orange-500"
              placeholder="50"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Precio por Litro (Bs)</label>
            <input
              type="number"
              step="0.01"
              value={precioLitro}
              onChange={(e) => setPrecioLitro(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="p-3 bg-gray-100 rounded-lg">
            <p className="text-sm text-gray-600">Total:</p>
            <p className="text-2xl font-bold text-green-600">Bs {total}</p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Guardando...' : 'Conformar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}