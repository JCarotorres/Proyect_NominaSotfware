# Project memory

## Product intent & audience

- Sistema de gestión de nómina ("Nómina App") en español, dirigido a usuarios de RRHH/administración.
- Funciones previstas: gestión de empleados, cálculo de nómina, liquidaciones, reportes y configuración.
- Dashboard inicial con métricas: 120 empleados, 15 nóminas procesadas, 3 pendientes, 8 reportes.

## Brand personality & voice

- Tono funcional y profesional; textos de bienvenida directos y orientados a productividad ("Gestiona… desde un solo lugar").

## Visual design & UX direction

- Layout tipo panel administrativo: sidebar fijo (~240px) oscuro (#1f2937) + área principal clara (#f4f6f9).
- Paleta: grises neutros tipo Tailwind (#1f2937, #374151, #6b7280, #111827) sobre blanco; tarjetas con bordes redondeados (10px) y sombras suaves.
- Tipografía Arial/sans-serif; tipografía por defecto del sistema, sin fuente custom.
- Sidebar con enlaces apilados, hover #374151, transiciones de 0.3s.
- Dashboard con grid responsivo (`repeat(auto-fit, minmax(220px, 1fr))`); tarjetas de estadística con título gris y valor grande en negrita.
- Patrón preferido: cards blancas sobre fondo claro; encabezado blanco con sombra.

## Decisions, constraints & rationale

- Implementación inicial como HTML único autocontenido (CSS embebido en `<style>`, sin frameworks ni JS aún).
- Enlaces del sidebar son placeholders (`href="#"`); las secciones no están cableadas todavía.
- Idioma de la interfaz: español.

## Open questions & assumptions

- ¿Conectar las secciones del menú (vistas/SPA) o agregar interactividad? Quedó propuesto al usuario sin respuesta.
- Datos de estadísticas actualmente hardcodeados; falta definir fuente de datos o backend.
- Sin requisitos de accesibilidad ni branding específicos definidos aún.