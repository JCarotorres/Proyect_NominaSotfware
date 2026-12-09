# Project memory

## Product intent & audience

- Sistema de gestión de nómina ("Nómina App") en español, dirigido a usuarios de RRHH/administración.
- Módulos previstos: empleados, nómina, liquidaciones, reportes y configuración; dashboard con métricas (120 empleados, 15 nóminas procesadas, 3 pendientes, 8 reportes).
- Módulo Empleados implementado: tabla CRUD (código, documento, nombre, cargo, departamento, fecha ingreso, salario, estado) con búsqueda en tiempo real y formulario modal.

## Brand personality & voice

- Tono funcional y profesional; textos directos y orientados a productividad ("Gestiona… desde un solo lugar").

## Visual design & UX direction

- Layout tipo panel administrativo: sidebar fijo (~240px) oscuro (#1f2937) + área principal clara (#f4f6f9).
- Paleta: grises neutros tipo Tailwind (#1f2937, #374151, #6b7280, #111827) sobre blanco; tarjetas con bordes redondeados (10px) y sombras suaves.
- Tipografía Arial/sans-serif; sin fuente custom.
- Sidebar con enlaces apilados, hover #374151, transiciones de 0.3s.
- Dashboard con grid responsivo (`repeat(auto-fit, minmax(220px, 1fr))`); tarjetas de estadística con título gris y valor grande en negrita.
- Patrón de módulos: header con título + acciones (buscador, botón primario), tabla dentro de contenedor con scroll, insignias de estado (verde=Activo, rojo=Inactivo), acciones por fila (Editar/Eliminar), modal para crear/editar con form-grid de 2 columnas.
- Patrón preferido: cards blancas sobre fondo claro; encabezado blanco con sombra.

## Decisions, constraints & rationale

- Interfaz en español; contexto colombiano (formato de salario "$2.500.000", tipos de documento: Cédula, Pasaporte, CE; departamentos: Tecnología, Administración, Ventas, Contabilidad).
- Módulo Empleados conectado a base de datos con persistencia (tabla de empleados con seguridad RLS); crear/editar/eliminar funcionales, edición reutiliza el mismo modal.
- Se eliminó el botón "Ver" de las filas por no existir pantalla de detalle; se dejó como mejora futura.
- La estructura de módulos sigue el patrón: sección `.module-container` con header, tabla y modal asociado; CSS separado por módulo.
- Salarios formateados con separador de miles estilo colombiano.

## Open questions & assumptions

- Conectar las secciones restantes del sidebar (nómina, liquidaciones, reportes) siguiendo el patrón del módulo Empleados; siguiente paso propuesto: módulo de Nómina.
- Vista de detalle de empleado ("Ver") pendiente, ofrecida al usuario sin respuesta.
- Dashboard sigue con datos hardcodeados; falta conectar a fuente de datos real.
- Sin requisitos de accesibilidad ni branding específicos definidos aún.