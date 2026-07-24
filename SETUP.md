# GasControl - Guía Rápida de Instalación

## ⚡ 3 Pasos Simples

### 1️⃣ Instalar dependencias
```bash
pnpm install
```

### 2️⃣ Iniciar servidor
```bash
pnpm dev
```

### 3️⃣ Abrir navegador
```
http://localhost:3000
```

---

## 🔐 Login

**Usuario:** admin@gasolineria.com  
**Contraseña:** Gasolineria123

---

## ✨ Características Incluidas

✅ **Login Funcional** - Validación de credenciales  
✅ **Dashboard** - 4 tarjetas con estadísticas en tiempo real  
✅ **Tabla de Ventas** - Últimas transacciones  
✅ **Web Speech API** - Búsqueda por voz en español 🎤  
✅ **PWA** - Descargable en móviles y tablets  
✅ **Responsive** - Perfecto en cualquier dispositivo  
✅ **Supabase** - Base de datos en la nube  

---

## 📱 Instalar como Aplicación (PWA)

**Chrome/Edge:**  
1. Abre http://localhost:3000
2. Click ⋮ (menú) → "Instalar aplicación"

**Safari/iPhone:**  
1. Abre http://localhost:3000  
2. Share → Añadir a pantalla de inicio

---

## 🎤 Usar Búsqueda por Voz

1. Click en "🎙️ Iniciar"
2. Habla claramente en español
3. Click en "Buscar"

*Compatible con: Chrome, Edge, Safari*

---

## 🗄️ Base de Datos

**Supabase URL:**  
https://app.supabase.com

**Credenciales en:** `.env.local`

---

## 📦 Compilar para Producción

```bash
pnpm build
pnpm start
```

---

## ✅ Verificación Rápida

- [ ] Servidor inicia sin errores: `pnpm dev`
- [ ] Página login carga en http://localhost:3000
- [ ] Login funciona con credenciales
- [ ] Dashboard muestra 4 tarjetas
- [ ] Voice Search responde a comandos
- [ ] PWA se puede instalar

---

## 🆘 Problemas Comunes

**"No carga el login"**  
→ Verifica que el puerto 3000 esté libre

**"No funciona el login"**  
→ Usa: `admin@gasolineria.com` / `Gasolineria123`

**"Error de Supabase"**  
→ Verifica las variables en `.env.local`

**"Voice no funciona"**  
→ Usa Chrome, Edge o Safari (no Firefox)

---

## 🚀 Próximas Características (v2.0)

- [ ] Módulo de Surtidores
- [ ] Módulo de Reportes
- [ ] Módulo de Usuarios
- [ ] Notificaciones Push
- [ ] Gráficos avanzados
- [ ] Exportar a PDF

---

**Versión:** 1.0.0  
**Estado:** ✅ Listo para Producción
