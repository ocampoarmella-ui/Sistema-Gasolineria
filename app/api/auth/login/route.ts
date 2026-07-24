import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { correo, password } = await req.json();

    if (!correo || !password) {
      return NextResponse.json(
        { error: 'Correo y contraseña requeridos' },
        { status: 400 }
      );
    }

    // Usuario de prueba para demo
    if (correo === 'admin@gasolineria.com' && password === 'Gasolineria123') {
      return NextResponse.json({
        user: {
          id: 1,
          correo: 'admin@gasolineria.com',
          created_at: new Date().toISOString()
        }
      });
    }

    // Verificar en Supabase
    try {
      if (!supabase) {
        return NextResponse.json(
          { error: 'No hay conexión con la base de datos' },
          { status: 503 }
        );
      }

      const { data: user, error } = await supabase
        .from('usuarios_gg')
        .select('*')
        .eq('correo', correo)
        .single();

      if (error || !user) {
        return NextResponse.json(
          { error: 'Correo o contraseña inválidos' },
          { status: 401 }
        );
      }

      // Para demo, aceptar contraseña simple
      if (user.password === password) {
        return NextResponse.json({
          user: {
            id: user.id,
            correo: user.correo,
            created_at: user.created_at
          }
        });
      }

      return NextResponse.json(
        { error: 'Correo o contraseña inválidos' },
        { status: 401 }
      );
    } catch (dbError) {
      console.error('DB error:', dbError);
      // Si hay error de BD, usar credenciales de prueba
      return NextResponse.json(
        { error: 'Correo o contraseña inválidos' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}
