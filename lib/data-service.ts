import { supabase } from './supabase';

export interface Surtidor {
  id: number;
  numero: number;
  combustible: string;
  capacidad: number;
  nivel_actual: number;
  estado: string;
  created_at: string;
}

export interface Venta {
  id: number;
  surtidor_id: number;
  placa: string;
  combustible: string;
  litros: number;
  precio_litro: number;
  total: number;
  fecha: string;
}

export interface Alerta {
  id: number;
  surtidor_id: number;
  tipo: string;
  mensaje: string;
  estado: string;
  fecha: string;
}

let lastDataError: string | null = null;

const demoModeEnabled = process.env.NEXT_PUBLIC_ENABLE_DEMO_DATA === 'true';

function setLastDataError(error: unknown) {
  const message = error instanceof Error ? error.message : 'Error desconocido al consultar Supabase.';
  lastDataError = message;
  console.error('Supabase data error:', message);
}

function clearLastDataError() {
  lastDataError = null;
}

function buildConfigurationError() {
  return 'No se pudo conectar a Supabase. Revisa NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY o NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, además de las políticas RLS y el nombre de las tablas.';
}

function hasSupabaseClient() {
  return Boolean(supabase);
}

export const dataService = {
  clearLastError: () => clearLastDataError(),
  getLastError: () => lastDataError,

  async getSurtidores(): Promise<Surtidor[]> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('surtidores_gg')
        .select('*')
        .order('numero', { ascending: true });

      if (error) throw error;
      clearLastDataError();
      return data || [];
    } catch (error) {
      setLastDataError(error);
      return [];
    }
  },

  async createSurtidor(surtidor: Omit<Surtidor, 'id' | 'created_at'>): Promise<Surtidor | null> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('surtidores_gg')
        .insert([surtidor])
        .select()
        .single();

      if (error) throw error;
      clearLastDataError();
      return data;
    } catch (error) {
      setLastDataError(error);
      return null;
    }
  },

  async getVentas(): Promise<Venta[]> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('ventas_gg')
        .select('*')
        .order('fecha', { ascending: false });

      if (error) throw error;
      clearLastDataError();
      return data || [];
    } catch (error) {
      setLastDataError(error);
      return [];
    }
  },

  async getUltimasVentas(limit: number = 10): Promise<Venta[]> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('ventas_gg')
        .select('*')
        .order('fecha', { ascending: false })
        .limit(limit);

      if (error) throw error;
      clearLastDataError();
      return data || [];
    } catch (error) {
      setLastDataError(error);
      return [];
    }
  },

  async createVenta(venta: Omit<Venta, 'id' | 'fecha'>): Promise<Venta | null> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const fecha = new Date().toISOString();
      const nuevaVenta = { ...venta, fecha };

      const { data, error } = await supabase!
        .from('ventas_gg')
        .insert([nuevaVenta])
        .select()
        .single();

      if (error) throw error;
      clearLastDataError();
      return data;
    } catch (error) {
      setLastDataError(error);
      return null;
    }
  },

  async getAlertas(): Promise<Alerta[]> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('alertas_gg')
        .select('*')
        .order('fecha', { ascending: false });

      if (error) throw error;
      clearLastDataError();
      return data || [];
    } catch (error) {
      setLastDataError(error);
      return [];
    }
  },

  async getAlertasActivas(): Promise<Alerta[]> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { data, error } = await supabase!
        .from('alertas_gg')
        .select('*')
        .eq('estado', 'Pendiente')
        .order('fecha', { ascending: false });

      if (error) throw error;
      clearLastDataError();
      return data || [];
    } catch (error) {
      setLastDataError(error);
      return [];
    }
  },

  async createAlerta(alerta: Omit<Alerta, 'id' | 'fecha'>): Promise<Alerta | null> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const fecha = new Date().toISOString();
      const nuevaAlerta = { ...alerta, fecha };

      const { data, error } = await supabase!
        .from('alertas_gg')
        .insert([nuevaAlerta])
        .select()
        .single();

      if (error) throw error;
      clearLastDataError();
      return data;
    } catch (error) {
      setLastDataError(error);
      return null;
    }
  },

  async updateAlertaEstado(id: number, estado: string): Promise<boolean> {
    try {
      if (!hasSupabaseClient()) {
        throw new Error(buildConfigurationError());
      }

      const { error } = await supabase!
        .from('alertas_gg')
        .update({ estado })
        .eq('id', id);

      if (error) throw error;
      clearLastDataError();
      return true;
    } catch (error) {
      setLastDataError(error);
      return false;
    }
  },

  async getEstadisticas(): Promise<{
    totalVentas: number;
    totalIngresos: number;
    totalLitros: number;
    totalAlertas: number;
  }> {
    try {
      const ventas = await dataService.getVentas();
      const alertas = await dataService.getAlertas();

      const totalVentas = ventas.length;
      const totalIngresos = ventas.reduce((sum, v) => sum + v.total, 0);
      const totalLitros = ventas.reduce((sum, v) => sum + v.litros, 0);
      const totalAlertas = alertas.filter(a => a.estado === 'Pendiente').length;

      clearLastDataError();
      return {
        totalVentas,
        totalIngresos,
        totalLitros,
        totalAlertas
      };
    } catch (error) {
      setLastDataError(error);
      return {
        totalVentas: 0,
        totalIngresos: 0,
        totalLitros: 0,
        totalAlertas: 0
      };
    }
  }
};
