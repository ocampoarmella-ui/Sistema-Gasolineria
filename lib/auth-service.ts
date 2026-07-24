import { supabase } from './supabase';
import bcrypt from 'bcryptjs';

export interface LoginCredentials {
  correo: string;
  password: string;
}

export interface User {
  id: number;
  correo: string;
  created_at: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('usuarios_gg')
        .select('*')
        .eq('correo', credentials.correo)
        .single();

      if (error || !data) {
        return null;
      }

      // Verificar password
      const passwordMatch = await bcrypt.compare(credentials.password, data.password);
      
      if (!passwordMatch) {
        return null;
      }

      return {
        id: data.id,
        correo: data.correo,
        created_at: data.created_at
      };
    } catch (error) {
      console.error('Login error:', error);
      return null;
    }
  },

  async getUserById(id: number): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('usuarios_gg')
        .select('id, correo, created_at')
        .eq('id', id)
        .single();

      if (error || !data) {
        return null;
      }

      return data;
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  }
};
