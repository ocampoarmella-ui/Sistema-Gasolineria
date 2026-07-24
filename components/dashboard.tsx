'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { dataService, Venta, Alerta } from '@/lib/data-service';
import { VoiceSearch } from './voice-search';
import { AddVentaForm } from './add-venta-form';
import { SalesFilter } from './sales-filter';

interface Estadisticas {
  totalVentas: number;
  totalIngresos: number;
  totalLitros: number;
  totalAlertas: number;
}

interface User {
  id: number;
  correo: string;
}

export function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<Estadisticas | null>(null);
  const [ventas, setVentas] = useState<Venta[]>([]);
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDays, setFilterDays] = useState(1);
  const [dbError, setDbError] = useState<string | null>(null);
  const router = useRouter();

  const loadData = async () => {
    try {
      dataService.clearLastError();
      const [estadisticas, ultimasVentas, alertasData] = await Promise.all([
        dataService.getEstadisticas(),
        dataService.getUltimasVentas(10),
        dataService.getAlertasActivas()
      ]);

      setStats(estadisticas);
      setDbError(dataService.getLastError());
      
      // Filtrar ventas por días
      const now = new Date();
      const filtered = ultimasVentas.filter(v => {
        const ventaDate = new Date(v.fecha);
        const daysDiff = (now.getTime() - ventaDate.getTime()) / (1000 * 60 * 60 * 24);
        return daysDiff <= filterDays;
      });
      
      setVentas(filtered);
      setAlertas(alertasData);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setDbError('No se pudieron cargar los datos del dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/');
      return;
    }
    setUser(JSON.parse(userStr) as User);
    loadData();
  }, [router]);

  useEffect(() => {
    if (user) loadData();
  }, [filterDays]);

  const handleResolveAlerta = async (alertaId: number) => {
    await dataService.updateAlertaEstado(alertaId, 'Resuelta');
    setAlertas(alertas.filter(a => a.id !== alertaId));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-50 flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">GasControl</h1>
              <p className="text-sm text-gray-600">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Bienvenido, {user.correo}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <VoiceSearch
  onResults={(ventas)=>{
    setVentas(ventas);
  }}
/>

        {dbError && (
          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-semibold">No se pudieron leer los datos de Supabase</p>
            <p className="mt-1">{dbError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Ventas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats?.totalVentas || 0}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 6H6.28l-.31-1.243A1 1 0 005 4H3z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Ingresos</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  Bs {(stats?.totalIngresos || 0).toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.16 5.314l4.897-1.596A1 1 0 0115 4.981V10a6 6 0 11-6-6 1 1 0 01.316 1.949l2.844-.924A6 6 0 005 10v4.869A7 7 0 1115 4.981V4.5a1 1 0 01-1.684-.737L8.16 5.314z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Litros</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{(stats?.totalLitros || 0).toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1V3a1 1 0 011-1h4a1 1 0 011 1v1h1V3a1 1 0 011 1v1h1a2 2 0 012 2v1a1 1 0 01-2 0V7H4v10a2 2 0 002 2h8a2 2 0 002-2V7h1a1 1 0 110 2h-1v8a4 4 0 01-4 4H7a4 4 0 01-4-4V7a2 2 0 012-2h1V3a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Alertas Activas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats?.totalAlertas || 0}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Últimas Ventas</h2>
            <AddVentaForm onSuccess={loadData} />
          </div>
          
          <SalesFilter onFilterChange={setFilterDays} />
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Placa</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Combustible</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Litros</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Precio/L (Bs)</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Total (Bs)</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ventas.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-500">
                      No hay ventas en este período
                    </td>
                  </tr>
                ) : (
                  ventas.map((venta) => (
                    <tr key={venta.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                      <td className="py-3 px-4 text-sm text-gray-900">{venta.placa}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{venta.combustible}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{venta.litros.toFixed(2)}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{venta.precio_litro.toFixed(2)}</td>
                      <td className="py-3 px-4 text-sm font-semibold text-green-600">{venta.total.toFixed(2)}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(venta.fecha).toLocaleString('es-VE')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {alertas.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Alertas Activas</h2>
            <div className="space-y-3">
              {alertas.map((alerta) => (
                <div key={alerta.id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-red-900">{alerta.tipo}</p>
                      <p className="text-sm text-red-700 mt-1">{alerta.mensaje}</p>
                      <p className="text-xs text-red-600 mt-2">
                        {new Date(alerta.fecha).toLocaleString('es-VE')}
                      </p>
                    </div>
                    <button
                      onClick={() => handleResolveAlerta(alerta.id)}
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm font-medium transition"
                    >
                      Surtidor Llenado
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}