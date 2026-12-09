import { supabase } from './supabase.js';

const statTotal = document.getElementById('statTotalEmpleados');
const statActivos = document.getElementById('statEmpleadosActivos');
const statInactivos = document.getElementById('statEmpleadosInactivos');
const statNomina = document.getElementById('statNominaMensual');

export async function actualizarDashboard() {
  const { data, error } = await supabase
    .from('empleados')
    .select('estado, salario');

  if (error) {
    statTotal.textContent = '—';
    statActivos.textContent = '—';
    statInactivos.textContent = '—';
    statNomina.textContent = '—';
    console.error(error);
    return;
  }

  const empleados = data ?? [];
  const activos = empleados.filter((e) => e.estado === 'Activo');
  const nominaMensual = activos.reduce((suma, e) => suma + Number(e.salario ?? 0), 0);

  statTotal.textContent = empleados.length;
  statActivos.textContent = activos.length;
  statInactivos.textContent = empleados.length - activos.length;
  statNomina.textContent = '$' + nominaMensual.toLocaleString('es-CO', { maximumFractionDigits: 0 });
}

actualizarDashboard();
