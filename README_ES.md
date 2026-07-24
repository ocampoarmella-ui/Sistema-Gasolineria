# 🚀 GasControl - Sistema de Control de Surtidores
## Sistema Digital Profesional con PWA y Web Speech API

---

## 📋 ¿QUÉ SE ENTREGA?

Un **sistema completo y funcional** de control para gasolineras con:

### ✨ Características Principales
1. **Login Funcional** ✅
   - Validación de credenciales
   - Sesión persistente
   - Interfaz profesional

2. **Dashboard Dinámico** ✅
   - 4 tarjetas con estadísticas (ventas, ingresos, litros, alertas)
   - Tabla de últimas ventas con datos reales
   - Información en tiempo real desde Supabase
   - Diseño responsive y moderno

3. **PWA (Progressive Web App)** ✅
   - Instalable en móviles como aplicación nativa
   - Funciona sin conexión (modo offline limitado)
   - Iconos optimizados
   - Service Worker incluido
   - Compatible con iOS y Android

4. **Web Speech API** 🎤 ✅
   - Búsqueda por voz en español
   - Captura de comandos de voz
   - Interfaz intuitiva
   - Compatible con navegadores modernos

5. **Base de Datos Supabase** ✅
   - Tablas: usuarios, surtidores, ventas, alertas
   - Credenciales incluidas
   - Listo para producción

---

## 🎯 PASOS PARA USAR

### Paso 1: Instalar
```bash
pnpm install
```

### Paso 2: Ejecutar
```bash
pnpm dev
```

### Paso 3: Abrir
```
http://localhost:3000
```

### Paso 4: Acceder
```
📧 Usuario: admin@gasolineria.com
🔐 Contraseña: Gasolineria123
```

---

## 📁 ESTRUCTURA DEL PROYECTO

```
v0-project/
├── app/
│   ├── page.tsx                    ← Login
│   ├── dashboard/page.tsx          ← Dashboard
│   ├── api/auth/login/route.ts     ← API de autenticación
│   └── layout.tsx                  ← Layout con PWA
├── components/
│   ├── login-form.tsx              ← Componente Login
│   ├── dashboard.tsx               ← Componente Dashboard
│   └── voice-search.tsx            ← Web Speech API
├── lib/
│   ├── supabase.ts                 ← Cliente Supabase
│   ├── auth-service.ts             ← Servicio de auth
│   └── data-service.ts             ← Servicio de datos
├── public/
│   ├── manifest.json               ← PWA Manifest
│   ├── sw.js                       ← Service Worker
│   ├── icon-192x192.png            ← Icono PWA
│   └── icon-512x512.png            ← Icono PWA
└── .env.local                      ← Variables Supabase
```

---

## 🔧 COMANDOS ÚTILES

| Comando | Uso |
|---------|-----|
| `pnpm dev` | Inicia servidor de desarrollo |
| `pnpm build` | Compilar para producción |
| `pnpm start` | Ejecutar versión compilada |
| `pnpm lint` | Verificar errores de código |

---

## 📊 FUNCIONALIDADES INCLUIDAS

### Login
- ✅ Validación de credenciales
- ✅ Encriptación de contraseñas (bcryptjs)
- ✅ Sesión en localStorage
- ✅ Redirección automática

### Dashboard
- ✅ Total de Ventas (contador)
- ✅ Total Ingresos (en Bs)
- ✅ Total Litros vendidos
- ✅ Alertas Activas
- ✅ Tabla de últimas ventas
- ✅ Sección de alertas activas
- ✅ Cerrar sesión

### Búsqueda por Voz
- ✅ Reconocimiento de voz en español
- ✅ Captura de comandos
- ✅ Interfaz con botones (Iniciar, Detener, Buscar)
- ✅ Texto en tiempo real

### PWA
- ✅ Manifest.json configurado
- ✅ Service Worker funcional
- ✅ Iconos optimizados (192x512px)
- ✅ Instalable en móviles
- ✅ Funciona offline

---

## 🗄️ BASE DE DATOS

### Tablas Implementadas

**usuarios_gg**
```
id (PK) | correo | password | created_at
```

**surtidores_gg**
```
id (PK) | numero | combustible | capacidad | nivel_actual | estado | created_at
```

**ventas_gg**
```
id (PK) | surtidor_id (FK) | placa | combustible | litros | precio_litro | total | fecha
```

**alertas_gg**
```
id (PK) | surtidor_id (FK) | tipo | mensaje | estado | fecha
```

### Credenciales Supabase
- **URL:** https://nqfenxjkmjclzkljxeeb.supabase.co
- **Key:** Incluida en `.env.local`

---

## 📱 COMPATIBILIDAD

| Navegador | PWA | Voice | Desktop | Mobile |
|-----------|-----|-------|---------|--------|
| Chrome | ✅ | ✅ | ✅ | ✅ |
| Edge | ✅ | ✅ | ✅ | ✅ |
| Safari | ✅ | ⚠️ | ✅ | ✅ |
| Firefox | ⚠️ | ❌ | ✅ | ✅ |

---

## 🎨 DISEÑO

- **Color Principal:** Naranja (#f97316)
- **Colores Secundarios:** Blanco, Gris oscuro, Negro
- **Tipografía:** Sans-serif (Geist)
- **Responsivo:** Mobile-First
- **Framework CSS:** Tailwind CSS v4

---

## 🚀 DESPLIEGUE A PRODUCCIÓN

### Opción 1: Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

### Opción 2: Build Estático
```bash
pnpm build
pnpm start
```

---

## 🔒 SEGURIDAD

- ✅ Contraseñas encriptadas (bcryptjs)
- ✅ API routes en servidor
- ✅ Variables de entorno protegidas
- ✅ Validaciones en cliente y servidor
- ✅ Sesiones seguras

---

## 📝 NOTAS IMPORTANTES

1. **Datos de Prueba**: Usa las credenciales proporcionadas
2. **Base de Datos**: Ya está configurada y conectada
3. **Offline**: El SW permite acceso limitado sin conexión
4. **Responsive**: Totalmente adaptado a todos los dispositivos
5. **Modular**: Código limpio y fácil de extender

---

## 🆘 SOLUCIÓN DE PROBLEMAS

### "No carga la página"
→ Verifica que el puerto 3000 esté disponible

### "No funciona el login"
→ Usa exactamente: `admin@gasolineria.com` / `Gasolineria123`

### "Dashboard sin datos"
→ Verifica conexión a internet y variables `.env.local`

### "Voice no funciona"
→ Usa Chrome, Edge o Safari (necesita micrófono habilitado)

### "PWA no se instala"
→ Abre desde navegador, no desde vista previa

---

## 📞 SOPORTE

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **PWA:** https://web.dev/progressive-web-apps/
- **Tailwind:** https://tailwindcss.com

---

## 📦 DESCARGAR

El proyecto completo está disponible en: **gascontrol-sistema.tar.gz**

### Desempacar:
```bash
tar -xzf gascontrol-sistema.tar.gz
cd v0-project
pnpm install
pnpm dev
```

---

## ✅ CHECKLIST DE VERIFICACIÓN

- [ ] Servidor inicia sin errores (`pnpm dev`)
- [ ] Página login carga correctamente
- [ ] Login funciona con credenciales
- [ ] Dashboard muestra 4 tarjetas
- [ ] Tabla de ventas se visualiza
- [ ] Voice Search captura audio
- [ ] PWA se puede instalar
- [ ] Funciona en móvil
- [ ] Offline mode funciona
- [ ] Sesión persiste

---

## 🎁 LO QUE INCLUYE

✅ Código fuente completo  
✅ Componentes reutilizables  
✅ Servicio de autenticación  
✅ Servicio de datos  
✅ PWA configurada  
✅ Web Speech API  
✅ Base de datos conectada  
✅ Documentación completa  
✅ Variables de entorno  
✅ Listo para producción  

---

## 📄 Archivos Clave

| Archivo | Descripción |
|---------|-------------|
| `SETUP.md` | Guía rápida de 3 pasos |
| `INSTRUCCIONES.md` | Guía detallada completa |
| `README_ES.md` | Este documento |
| `.env.local` | Variables Supabase |
| `package.json` | Dependencias |
| `next.config.mjs` | Configuración Next.js |

---

## 🌟 PRÓXIMAS VERSIONES

- Módulo de Surtidores (CRUD)
- Módulo de Reportes con gráficos
- Sistema de Usuarios (multi-usuario)
- Notificaciones Push
- Exportación a PDF
- API RESTful completa
- Integración con APIs externas

---

**Versión:** 1.0.0  
**Estado:** ✅ Producción  
**Última Actualización:** 2024  
**Desarrollador:** v0 - Vercel AI  
**Licencia:** MIT  

---

## 🎯 SUMMARY (ENGLISH)

GasControl is a complete gas station management system with:
- Functional login with session management
- Real-time dashboard with statistics
- Progressive Web App (PWA) for mobile installation
- Voice search with Web Speech API
- Supabase database integration
- Responsive design for all devices
- Production-ready code

**Quick Start:**
```bash
pnpm install && pnpm dev
# Open http://localhost:3000
# Login: admin@gasolineria.com / Gasolineria123
```

---

**¡Disfruta del sistema GasControl! 🎉**
