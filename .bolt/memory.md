# Project memory

## Product intent & audience

- Sistema de gestión de nómina ("Nómina App") en español, dirigido a usuarios de RRHH/administración.
- Módulos previstos: empleados, nómina, liquidaciones, reportes y configuración; dashboard con métricas (120 empleados, 15 nóminas procesadas, 3 pendientes, 8 reportes).
- Módulo Empleados: tabla CRUD con búsqueda en tiempo real y formulario modal organizado en **4 pestañas** basadas en imágenes de referencia del usuario: **Generales, Personales, Laborales y Novedades**.
- Las "Novedades" son eventos/cambios que se cargan a los empleados y serán consumidos por otros módulos (ej. nómina).

## Brand personality & voice

- Tono funcional y profesional; textos directos y orientados a productividad ("Gestiona… desde un solo lugar").

## Visual design & UX direction

- Layout tipo panel administrativo: sidebar fijo (~240px) oscuro (#1f2937) + área principal clara (#f4f6f9).
- Paleta: grises neutros tipo Tailwind (#1f2937, #374151, #6b7280, #111827) sobre blanco; tarjetas con bordes redondeados (10px) y sombras suaves.
- Tipografía Arial/sans-serif; sin fuente custom.
- Sidebar con enlaces apilados, hover #374151, transiciones de 0.3s.
- Dashboard con grid responsivo (`repeat(auto-fit, minmax(220px, 1fr))`); tarjetas de estadística con título gris y valor grande en negrita.
- Patrón de módulos: header con título + acciones (buscador, botón primario), tabla en contenedor con scroll, insignias de estado (verde=Activo, rojo=Inactivo), acciones por fila (Editar/Eliminar), modal con form-grid de 2 columnas.
- Formulario de empleados: navegación por pestañas dentro del modal (Generales, Personales, Laborales, Novedades); pestaña Novedades incluye tabla de novedades del empleado.
- Patrón preferido: cards blancas sobre fondo claro; encabezado blanco con sombra.

## Decisions, constraints & rationale

- Interfaz en español; contexto colombiano (salario "$2.500.000", documentos: Cédula, Pasaporte, CE; departamentos: Tecnología, Administración, Ventas, Contabilidad).
- Módulo Empleados conectado a base de datos con persistencia (tabla con RLS); crear/editar/eliminar funcionales, edición reutiliza el mismo modal.
- Se eliminó el botón "Ver" de filas por no existir pantalla de detalle; mejora futura.
- Estructura de módulos: sección `.module-container` con header, tabla y modal asociado; CSS separado por módulo.
- Salarios con separador de miles estilo colombiano.
- Implementación de pestañas del formulario fue "versión mínima funcional" por límite de tokens: solo campos principales de las imágenes + tabla de novedades de ejemplo; sin ampliar persistencia en esa ronda.

## Open questions & assumptions

- **Persistencia pendiente**: guardar en BD los campos adicionales de las pestañas Personales/Laborales y las novedades (actualmente solo señaladas/de ejemplo).
- Definir integración de novedades con los demás módulos (nómina, liquidaciones).
- Conectar secciones restantes del sidebar (nómina, liquidaciones, reportes) siguiendo el patrón del módulo Empleados; siguiente paso propuesto: módulo de Nómina.
- Vista de detalle de empleado ("Ver") pendiente, ofrecida al usuario sin respuesta.
- Dashboard con datos hardcodeados; falta conectar a fuente de datos real.
- Sin requisitos de accesibilidad ni branding específicos definidos aún.