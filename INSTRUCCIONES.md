# GasControl - Sistema de Control de Surtidores
## Manual de Instalación y Uso

---

## 📋 Requisitos Previos

- **Node.js** v18+ (verificar con `node -v`)
- **pnpm** v10+ (gestor de paquetes)
- Conexión a Internet (para Supabase)

---

## 🚀 Instalación Rápida

### 1️⃣ Instalar dependencias
```bash
pnpm install
```

### 2️⃣ Configurar variables de entorno

Ya están configuradas en `.env.development.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://nqfenxjkmjclzkljxeeb.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_-K85WkT8MaEG9YM368G2HQ_QvXkf5UE-
```

### 3️⃣ Ejecutar servidor de desarrollo
```bash
pnpm dev
```

El sistema estará disponible en: **http://localhost:3000**

---

## 🔐 Credenciales de Acceso

| Campo | Valor |
|-------|-------|
| **Correo** | admin@gasolineria.com |
| **Contraseña** | Gasolineria123 |

---

## ✨ Características Implementadas

### 1. **Login Funcional**
- ✅ Validación de credenciales contra Supabase
- ✅ Encriptación de contraseñas con bcryptjs
- ✅ Sesión persistente en localStorage

### 2. **Dashboard Completo**
- ✅ Tarjetas con estadísticas en tiempo real:
  - Total de Ventas
  - Total de Ingresos (Bs)
  - Total de Litros vendidos
  - Alertas Activas
- ✅ Tabla de últimas ventas con datos reales
- ✅ Sección de alertas activas
- ✅ Cierre de sesión

### 3. **PWA (Progressive Web App)**
- ✅ `manifest.json` para instalación
- ✅ `service-worker.js` para funcionamiento offline
- ✅ Iconos optimizados (192x192 y 512x512)
- ✅ Compatible con iOS y Android

**Para instalar como PWA:**
- En Chrome/Edge: Click en el ícono de "Instalar" (esquina superior derecha)
- En Safari/iOS: Share → Añadir a pantalla de inicio

### 4. **Web Speech API** 🎤
- ✅ Búsqueda por voz en español
- ✅ Captura de comandos de voz
- ✅ Compatible con Chrome, Edge, Safari

**Uso:**
1. Click en botón "🎙️ Iniciar"
2. Hablar claramente
3. Click en "Buscar" para procesar

---

## 📂 Estructura del Proyecto

```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx              # Página de Login
│   ├── dashboard/
│   │   └── page.tsx          # Página del Dashboard
│   ├── layout.tsx            # Layout raíz con PWA
│   └── globals.css           # Estilos globales
├── components/
│   ├── login-form.tsx        # Formulario de login
│   ├── dashboard.tsx         # Componente dashboard
│   ├── voice-search.tsx      # Búsqueda por voz
│   └── ui/
│       └── button.tsx        # Botón reutilizable
├── lib/
│   ├── supabase.ts           # Cliente Supabase
│   ├── auth-service.ts       # Servicio de autenticación
│   └── data-service.ts       # Servicio de datos
├── public/
│   ├── manifest.json         # Configuración PWA
│   ├── sw.js                 # Service Worker
│   ├── icon-192x192.png      # Icono PWA
│   └── icon-512x512.png      # Icono PWA
└── package.json              # Dependencias del proyecto
```

---

## 🔧 Comandos Útiles

### Desarrollo
```bash
pnpm dev          # Inicia servidor en http://localhost:3000
```

### Producción
```bash
pnpm build        # Compila para producción
pnpm start        # Ejecuta versión producción
```

### Otros
```bash
pnpm lint         # Verifica errores de código
```

---

## 🗄️ Base de Datos (Supabase)

Tablas configuradas:

### `usuarios_gg`
```sql
- id: Serial (PK)
- correo: VARCHAR(100) UNIQUE
- password: TEXT (encriptada)
- created_at: TIMESTAMP
```

### `surtidores_gg`
```sql
- id: Serial (PK)
- numero: INTEGER UNIQUE
- combustible: VARCHAR(30)
- capacidad: DECIMAL(10,2)
- nivel_actual: DECIMAL(10,2)
- estado: VARCHAR(20)
- created_at: TIMESTAMP
```

### `ventas_gg`
```sql
- id: Serial (PK)
- surtidor_id: INTEGER (FK)
- placa: VARCHAR(15)
- combustible: VARCHAR(30)
- litros: DECIMAL(10,2)
- precio_litro: DECIMAL(10,2)
- total: DECIMAL(10,2)
- fecha: TIMESTAMP
```

### `alertas_gg`
```sql
- id: Serial (PK)
- surtidor_id: INTEGER (FK)
- tipo: VARCHAR(30)
- mensaje: TEXT
- estado: VARCHAR(20)
- fecha: TIMESTAMP
```

---

## 🌐 Acceso a Supabase

**URL del Proyecto:** https://nqfenxjkmjclzkljxeeb.supabase.co

Para acceder al panel de administración:
1. Ir a: https://app.supabase.com
2. Crear cuenta o iniciar sesión
3. Buscar proyecto: `nqfenxjkmjclzkljxeeb`

---

## 📱 Compatibilidad

| Navegador | PWA | Voice API | Desktop | Mobile |
|-----------|-----|-----------|---------|--------|
| Chrome | ✅ | ✅ | ✅ | ✅ |
| Edge | ✅ | ✅ | ✅ | ✅ |
| Safari | ✅ | ⚠️ | ✅ | ✅ |
| Firefox | ⚠️ | ❌ | ✅ | ✅ |

---

## 🛠️ Solución de Problemas

### "No puedo acceder a la BD"
- Verifica las variables de entorno en `.env.development.local`
- Asegúrate de tener conexión a Internet
- Revisa que el URL de Supabase sea correcto

### "El login no funciona"
- Verifica que hayas ingresado las credenciales correctas
- Revisa en Supabase que el usuario exista en la tabla `usuarios_gg`
- Asegúrate que la contraseña sea: `Gasolineria123`

### "El Service Worker no se registra"
- Abre DevTools (F12) → Console
- Verifica si hay errores de red
- En desarrollo, puede haber demoras en el registro

### "Voice API no funciona"
- Usa navegadores basados en Chromium (Chrome, Edge)
- Verifica el micrófono esté habilitado
- Habla claramente en español

---

## 📦 Despliegue a Producción

### Opción 1: Vercel (Recomendado)
```bash
pnpm install -g vercel
vercel
```

### Opción 2: Build estático
```bash
pnpm build
pnpm start
```

---

## 📝 Notas Importantes

1. **Datos de Prueba:** La BD viene preconfigurada. Puedes agregar datos desde Supabase.
2. **Seguridad:** Las contraseñas se encriptan con bcryptjs antes de guardar.
3. **Offline:** El Service Worker permite uso limitado sin conexión.
4. **Responsive:** Totalmente adaptado a móviles y tablets.

---

## 📞 Soporte

Para problemas con:
- **Supabase:** https://supabase.com/docs
- **Next.js:** https://nextjs.org/docs
- **PWA:** https://web.dev/progressive-web-apps/

---

**Versión:** 1.0.0  
**Última actualización:** 2024  
**Estado:** ✅ Producción Lista
