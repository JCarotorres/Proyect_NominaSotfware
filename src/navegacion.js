const enlaces = document.querySelectorAll('.sidebar a[data-view]');
const vistas = document.querySelectorAll('.view');
const titulo = document.getElementById('vistaTitulo');

const titulos = {
  dashboard: 'Dashboard',
  empleados: 'Gestión de Empleados',
  nomina: 'Nómina',
  liquidaciones: 'Liquidaciones',
  reportes: 'Reportes',
  configuracion: 'Configuración',
};

export function mostrarVista(nombre) {
  if (!titulos[nombre]) nombre = 'dashboard';

  vistas.forEach((v) => v.classList.remove('active'));
  const vista = document.getElementById(`view-${nombre}`);
  if (vista) vista.classList.add('active');

  enlaces.forEach((a) => a.classList.toggle('active', a.dataset.view === nombre));

  titulo.textContent = titulos[nombre];
}

enlaces.forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const vista = a.dataset.view;
    history.replaceState(null, '', `#${vista}`);
    mostrarVista(vista);
  });
});

const inicial = location.hash.replace('#', '') || 'dashboard';
mostrarVista(inicial);
