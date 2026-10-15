# 🐎 EQUELI — Sistema Integrado de Gestión, Clases, Pagos y Analítica Ecuestre

> **"Menos tiempo administrando, más tiempo con los caballos."**  
> Plataforma SaaS profesional diseñada para centros ecuestres, escuelas de equitación y clubes hípicos en Chile y Latinoamérica.

---

## 🎯 Propuesta de Valor y Problemas que Resuelve

Equeli centraliza en un único sistema integrado la operativa y administración de una escuela o centro ecuestre:

1. **Fin de la dispersión de información**: Adiós a planillas de Excel desactualizadas, cuadernos de papel y cobros perdidos en chats de WhatsApp.
2. **Control riguroso de clases y bonos**: Control automático de asistencias y descuento idempotente de sesiones por bono contratado.
3. **Libro mayor y cobros transparentes**: Registro de abonos, saldos pendientes y recordatorios amables preformateados por WhatsApp con datos bancarios chilenos.
4. **Agendas conectadas sin solapamiento**: Calendario global y del profesor con detección de colisiones de pistas, caballos y horarios.
5. **Bienestar animal y monitoreo de fatiga**: Registro de minutos en pista por caballo para prevenir sobreesfuerzos y lesiones en tandas de escuela.
6. **Políticas comerciales justas**: Planes diferenciados únicamente por alumnos activos ($15.000 CLP Esencial / $30.000 CLP Plus). Los alumnos inactivos liberan cupo sin perder jamás su historial.

---

## 🚀 Arquitectura y Módulos del Sistema

### 1. Roles y Permisos Granulares
- **Administrador**: Control total del centro, agenda de todas las pistas y profesores, gestión de tarifas, altas/bajas de alumnos, libro mayor contable y métricas de rentabilidad.
- **Profesor**: Acceso enfocado a su calendario de clases (mensual, semanal y diario), pase de lista al pie de pista, consulta operativa de sus alumnos asignados (sesiones restantes y cuota al día/pendiente) y reagendamiento asistido sin acceso a las finanzas globales del club.

### 2. Calendarios Conectados y Reagendamiento
- **Vistas**: Lista cronológica, Calendario Mensual interactivo, Vista Semanal y Vista Diaria horaria.
- **Filtros globales**: Pistas, profesores, caballos, modalidades (individual vs tandas grupales) y estados (`Programada`, `Completada`, `Cancelada`, `Reprogramada`).
- **Motor anti-solapamiento**: Valida en tiempo real que pista, caballo y profesor estén disponibles antes de confirmar o reagendar.

### 3. Ficha Práctica de Alumno y Gestión de Estados
- **Ficha 360°**: Clases disponibles, estado de cuota, última clase montada, próxima clase agendada, historial completo de asistencias e inasistencias.
- **Transición Activo/Inactivo con Auditoría**: Antes de desactivar a un alumno, el sistema evalúa compromisos pendientes (clases futuras agendadas, bonos vigentes y deudas pendientes), solicita justificación obligatoria y registra al operador responsable. Al reactivar, valida la capacidad del plan.

### 4. Paquetes de Sesiones y Descuento Idempotente
- Emisión de bonos (4, 8, 10 o 12 clases) con caducidad.
- El pase de lista descuenta la sesión de manera segura evitando duplicidades.

### 5. Control Financiero y WhatsApp
- Libro mayor de movimientos contables (`PagoRecibido`, `CompraPaquete`, `AjusteAdministrativo`).
- Recordatorios de pago por WhatsApp en 1 clic con instrucciones bancarias preconfiguradas.

### 6. Web Pública Profesional y Sección FAQ
- Landing page ecuestre con identidad verde bosque (`#164228`), salvia (`#4a7c59`) y marfil cálido (`#faf8f5`).
- Precios transparentes en moneda local:
  - **Equeli Esencial**: $15.000 CLP / mes (hasta 30 alumnos activos).
  - **Equeli Plus**: $30.000 CLP / mes (hasta 100 alumnos activos).
- Acordeón accesible de **12 Preguntas Frecuentes oficiales**.
- Contacto directo a Santiago de Chile (+56 9 6844 9779 / equeli.app@gmail.com).

### 7. Experiencia Responsive
- **Celular**: Menú lateral tipo cajón (drawer) accesible con zonas de toque mínimas de 44px, vista de clases optimizada y pase de lista rápido.
- **Tablet**: Disposición fluida de paneles y tablas adaptadas sin scroll horizontal forzado.
- **Desktop**: Panel administrativo amplio y detallado con atajos directos.

---

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite 8
- **Estilos**: Tailwind CSS v4 con paleta y tokens ecuestres
- **Iconografía**: Lucide React
- **Estado Global**: React Context API estructurado con persistencia reactiva en `localStorage`
- **Accesibilidad**: ARIA compliant, navegación con teclado (`Tab`, `Enter`, `Space`)

---

## 💻 Puesta en Marcha Local

```bash
# 1. Clonar o navegar al directorio del proyecto
cd equipulse

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo Vite
npm run dev

# 4. Compilar para producción
npm run build
```

El servidor local se abrirá en `http://localhost:3000/` o `http://localhost:5173/`.

---

## 📦 Instrucciones para Subir a GitHub

Sigue estos pasos desde la terminal de tu computador:

### Paso 1: Crear el repositorio en GitHub
1. Ingresa a [GitHub](https://github.com/new).
2. Asigna un nombre al repositorio, por ejemplo: `equeli` o `equeli-saas`.
3. Selecciona si deseas que sea **Público** o **Privado**.
4. **No** marques la opción de inicializar con README (ya tenemos este archivo listo).
5. Haz clic en **Create repository**.

### Paso 2: Vincular y subir tu código desde la terminal
Abre una terminal PowerShell en la carpeta del proyecto y ejecuta:

```powershell
# Cambiar la rama principal a main
git branch -M main

# Agregar el enlace a tu repositorio remoto de GitHub (reemplaza TU_USUARIO por tu nombre de usuario en GitHub)
git remote add origin https://github.com/TU_USUARIO/equeli.git

# Subir todos los archivos y ramas
git push -u origin main
```

Si utilizas autenticación con clave SSH:
```bash
git remote add origin git@github.com:TU_USUARIO/equeli.git
git push -u origin main
```

---

## 📄 Licencia y Créditos

Desarrollado para la comunidad ecuestre de Chile y Latinoamérica.  
© Equeli. Todos los derechos reservados.
