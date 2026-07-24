# ⛽ SISTEMA DIGITAL DE CONTROL Y GESTIÓN PARA SURTIDOR DE GASOLINA

## 🚀 Aplicación Web Profesional para Administración de Estaciones de Servicio

Sistema digital desarrollado para optimizar la gestión y control de las operaciones principales de un surtidor de gasolina, permitiendo administrar ventas, surtidores, alertas, reportes y estadísticas mediante una interfaz moderna, profesional y responsiva.

El sistema está diseñado con una arquitectura modular, código limpio, validaciones, búsqueda avanzada y conexión en tiempo real con una base de datos en la nube utilizando Supabase PostgreSQL.

---

# ⭐ FUNCIONALIDADES PRINCIPALES IMPLEMENTADAS

## 🔐 Sistema de Login

- Inicio de sesión mediante correo electrónico y contraseña.
- Validación de credenciales.
- Control de acceso al sistema.
- Gestión de usuarios administradores.

---

# 📊 DASHBOARD PRINCIPAL

Panel central con información actualizada de la estación de servicio.

Incluye:

✅ Total de ventas realizadas.  
✅ Ingresos generados en Bs.  
✅ Litros vendidos.  
✅ Cantidad de alertas activas.  
✅ Tabla de últimas ventas registradas.

Información mostrada:

- Placa del vehículo.
- Tipo de combustible.
- Litros vendidos.
- Precio por litro.
- Total de venta.
- Fecha y hora.

---

# ⛽ MÓDULO DE SURTIDORES

Gestión completa de surtidores:

Funciones implementadas:

- Registrar surtidores.
- Visualizar información.
- Actualizar datos.
- Eliminar registros.
- Control de estado.
- Seguimiento del nivel actual de combustible.

Información administrada:

- Número de surtidor.
- Tipo de combustible.
- Capacidad.
- Nivel actual.
- Estado operativo.

---

# 🧾 MÓDULO DE VENTAS

Control completo de las ventas realizadas.

Funciones:

- Registro de nuevas ventas.
- Consulta de historial.
- Filtrado de información.
- Búsqueda de ventas.
- Actualización automática del dashboard.

Datos registrados:

- Placa del vehículo.
- Combustible adquirido.
- Cantidad de litros.
- Precio por litro.
- Total generado.
- Fecha de venta.

---

# 🚨 MÓDULO DE ALERTAS

Sistema de monitoreo y notificaciones.

Permite:

- Crear alertas.
- Visualizar alertas activas.
- Actualizar estados.
- Controlar incidencias.

Tipos de alertas:

- Nivel bajo de combustible.
- Mantenimiento.
- Revisión del sistema.
- Información general.

---

# 📈 MÓDULO DE REPORTES

Generación de información estadística del sistema:

Incluye:

- Resumen de ventas.
- Ingresos totales.
- Consumo de combustible.
- Historial operativo.
- Datos para análisis administrativo.

---

# 🎤 IMPLEMENTACIÓN DE WEB SPEECH API (BÚSQUEDA POR VOZ)

# ✅ WEB SPEECH API IMPLEMENTADA CORRECTAMENTE

El sistema integra reconocimiento de voz mediante la Web Speech API del navegador, permitiendo realizar búsquedas mediante comandos hablados.

El usuario puede interactuar con el sistema utilizando la voz para consultar información relacionada con ventas.

Ejemplos:

🎙️ "Gasolina Premium"

→ Muestra únicamente ventas de gasolina premium.

🎙️ "Surtidor 2"

→ Filtra ventas realizadas en el surtidor 2.

🎙️ "4587 ABC"

→ Busca la venta asociada a esa placa.

🎙️ "Diésel"

→ Muestra registros relacionados con combustible diésel.

Características:

- Reconocimiento de voz en español.
- Conversión automática de voz a texto.
- Búsqueda dinámica en la base de datos.
- Filtrado inteligente de resultados.
- Integración directa con Supabase.

---

# 📱 IMPLEMENTACIÓN PWA (PROGRESSIVE WEB APP)

# ✅ PWA IMPLEMENTADA CORRECTAMENTE

El sistema fue convertido en una Progressive Web Application (PWA), permitiendo una experiencia similar a una aplicación nativa.

Características implementadas:

✅ Instalación del sistema como aplicación.  
✅ Archivo Manifest configurado.  
✅ Iconos personalizados.  
✅ Funcionamiento optimizado en dispositivos móviles.  
✅ Experiencia responsive.  
✅ Preparado para uso multiplataforma.

El usuario puede acceder al sistema desde:

- Computadoras.
- Tablets.
- Smartphones.

Sin necesidad de instalar aplicaciones adicionales.

---

# 🛠️ TECNOLOGÍAS UTILIZADAS

## Frontend

- HTML5
- CSS3
- JavaScript
- React
- Next.js
- TypeScript
- Tailwind CSS


## Backend y Base de Datos

- Node.js
- Supabase
- PostgreSQL


## APIs y Servicios

- Supabase API
- Web Speech API
- PWA


## Herramientas de desarrollo

- Visual Studio Code
- Git
- GitHub
- pnpm
- Vercel

---

# 🗄️ BASE DE DATOS SUPABASE

La aplicación utiliza PostgreSQL mediante Supabase.

Tablas principales:

## usuarios_gg

Gestión de usuarios del sistema.

Campos principales:

- id
- correo
- password
- created_at


## surtidores_gg

Control de surtidores.

Campos:

- id
- numero
- combustible
- capacidad
- nivel_actual
- estado


## ventas_gg

Registro de operaciones comerciales.

Campos:

- id
- surtidor_id
- placa
- combustible
- litros
- precio_litro
- total
- fecha


## alertas_gg

Control de eventos y notificaciones.

Campos:

- id
- surtidor_id
- tipo
- mensaje
- estado
- fecha


---

# 🎨 DISEÑO DE INTERFAZ

El sistema utiliza una identidad visual profesional basada en:

🟧 Naranja:
- Color principal.
- Acciones importantes.
- Botones y elementos destacados.

⚪ Blanco:
- Fondos limpios.
- Mejor legibilidad.

⚫ Gris oscuro y negro:
- Contraste.
- Elementos secundarios.
- Diseño moderno.

Características:

- Diseño responsive.
- Interfaz intuitiva.
- Componentes reutilizables.
- Navegación sencilla.

---

# ⚙️ INSTALACIÓN DEL PROYECTO

Clonar repositorio:

```bash
git clone https://github.com/ocampoarmella-ui/Sistema-Gasolineria.git
```

Ingresar al proyecto:

```bash
cd Sistema-Gasolineria
```

Instalar dependencias:

```bash
pnpm install
```

Crear archivo:

```
.env.local
```

Configurar variables:

```env
NEXT_PUBLIC_SUPABASE_URL=TU_URL_SUPABASE
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=TU_KEY_SUPABASE
```

Ejecutar:

```bash
pnpm dev
```

Abrir:

```
http://localhost:3000
```

---

# 🔒 SEGURIDAD

Medidas implementadas:

- Variables sensibles protegidas mediante `.env.local`.
- Validación de formularios.
- Manejo de errores.
- Control de conexión con Supabase.
- Código modular y organizado.

---

# 📌 ESTADO DEL PROYECTO

## ✅ SISTEMA COMPLETAMENTE IMPLEMENTADO

Funcionalidades finalizadas:

✔ Login  
✔ Dashboard  
✔ Gestión de surtidores  
✔ Gestión de ventas  
✔ Sistema de alertas  
✔ Reportes y estadísticas  
✔ Supabase PostgreSQL  
✔ PWA funcional  
✔ Web Speech API funcional  
✔ Búsqueda por voz integrada  
✔ Diseño responsive profesional  

---

# 👨‍💻 DESARROLLADOR

Proyecto académico:

**Sistema Digital de Control y Gestión para Surtidor de Gasolina**

Desarrollado utilizando tecnologías modernas para la administración eficiente de estaciones de servicio.
