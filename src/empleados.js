import { supabase } from './supabase.js';
import { actualizarDashboard } from './dashboard.js';

const tbody = document.getElementById('empleadosTableBody');
const buscarInput = document.getElementById('buscarEmpleado');
const btnNuevo = document.getElementById('btnNuevoEmpleado');
const modal = document.getElementById('empleadoModal');
const closeModal = document.querySelector('.close-modal');
const form = document.getElementById('empleadoForm');
const modalTitle = modal.querySelector('.modal-header h2');
const tabButtons = modal.querySelectorAll('.tab-button');
const tabPanels = modal.querySelectorAll('.employee-tab-panel');

let empleados = [];
let editandoId = null;

const fields = {
  codigo: document.getElementById('codigoEmpleado'),
  tipo_documento: document.getElementById('tipoDocumento'),
  numero_documento: document.getElementById('numeroDocumento'),
  nombres: document.getElementById('nombres'),
  apellidos: document.getElementById('apellidos'),
  correo: document.getElementById('correo'),
  telefono: document.getElementById('telefono'),
  fecha_ingreso: document.getElementById('fechaIngreso'),
  departamento: document.getElementById('departamento'),
  cargo: document.getElementById('cargo'),
  salario: document.getElementById('salario'),
  estado: document.getElementById('estado'),
};

const formatearSalario = (valor) => {
  if (valor == null) return '—';
  return '$' + Number(valor).toLocaleString('es-CO', { maximumFractionDigits: 0 });
};

const esc = (texto) => {
  const div = document.createElement('div');
  div.textContent = texto ?? '';
  return div.innerHTML;
};

function renderTabla(filtro = '') {
  const texto = filtro.trim().toLowerCase();
  const filtrados = empleados.filter((e) =>
    [e.codigo, e.numero_documento, e.nombres, e.apellidos, e.cargo, e.departamento]
      .some((v) => (v ?? '').toString().toLowerCase().includes(texto))
  );

  if (filtrados.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" class="empty-row">No se encontraron empleados</td></tr>';
    return;
  }

  tbody.innerHTML = filtrados.map((e) => `
    <tr data-id="${e.id}">
      <td>${esc(e.codigo)}</td>
      <td>${esc(e.numero_documento)}</td>
      <td>${esc(e.nombres)} ${esc(e.apellidos)}</td>
      <td>${esc(e.cargo) || '—'}</td>
      <td>${esc(e.departamento) || '—'}</td>
      <td>${e.fecha_ingreso || '—'}</td>
      <td>${formatearSalario(e.salario)}</td>
      <td><span class="status ${e.estado === 'Activo' ? 'active' : 'inactive'}">${esc(e.estado)}</span></td>
      <td>
        <button class="btn-edit" data-accion="editar">Editar</button>
        <button class="btn-delete" data-accion="eliminar">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

async function cargarEmpleados() {
  tbody.innerHTML = '<tr><td colspan="9" class="empty-row">Cargando empleados...</td></tr>';
  const { data, error } = await supabase
    .from('empleados')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    tbody.innerHTML = '<tr><td colspan="9" class="empty-row error">Error al cargar los empleados. Intenta de nuevo.</td></tr>';
    console.error(error);
    return;
  }

  empleados = data ?? [];
  renderTabla(buscarInput.value);
}

function abrirModal() {
  modal.classList.add('open');
}

function cerrarModal() {
  modal.classList.remove('open');
  form.reset();
  editandoId = null;
  modalTitle.textContent = 'Nuevo Empleado';
  delete form.dataset.editandoDocumento;
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const tab = button.dataset.tab;
    tabButtons.forEach((item) => item.classList.toggle('active', item === button));
    tabPanels.forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === tab));
  });
});

btnNuevo.addEventListener('click', abrirModal);
closeModal.addEventListener('click', cerrarModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModal();
});

buscarInput.addEventListener('input', () => renderTabla(buscarInput.value));

tbody.addEventListener('click', async (e) => {
  const boton = e.target.closest('button[data-accion]');
  if (!boton) return;

  const fila = boton.closest('tr');
  const id = fila.dataset.id;
  const empleado = empleados.find((emp) => emp.id === id);
  if (!empleado) return;

  if (boton.dataset.accion === 'editar') {
    editandoId = id;
    modalTitle.textContent = 'Editar Empleado';
    form.dataset.editandoDocumento = empleado.numero_documento;

    fields.codigo.value = empleado.codigo ?? '';
    fields.tipo_documento.value = empleado.tipo_documento ?? 'Cédula';
    fields.numero_documento.value = empleado.numero_documento ?? '';
    fields.nombres.value = empleado.nombres ?? '';
    fields.apellidos.value = empleado.apellidos ?? '';
    fields.correo.value = empleado.correo ?? '';
    fields.telefono.value = empleado.telefono ?? '';
    fields.fecha_ingreso.value = empleado.fecha_ingreso ?? '';
    fields.departamento.value = empleado.departamento ?? 'Tecnología';
    fields.cargo.value = empleado.cargo ?? '';
    fields.salario.value = empleado.salario ?? '';
    fields.estado.value = empleado.estado ?? 'Activo';

    abrirModal();
  }

  if (boton.dataset.accion === 'eliminar') {
    if (!confirm(`¿Eliminar al empleado ${empleado.nombres} ${empleado.apellidos}?`)) return;

    const { error } = await supabase.from('empleados').delete().eq('id', id);
    if (error) {
      alert('No se pudo eliminar el empleado. Intenta de nuevo.');
      console.error(error);
      return;
    }
    cargarEmpleados();
    actualizarDashboard();
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const registro = {
    codigo: fields.codigo.value.trim(),
    tipo_documento: fields.tipo_documento.value,
    numero_documento: fields.numero_documento.value.trim(),
    nombres: fields.nombres.value.trim(),
    apellidos: fields.apellidos.value.trim(),
    correo: fields.correo.value.trim() || null,
    telefono: fields.telefono.value.trim() || null,
    fecha_ingreso: fields.fecha_ingreso.value || null,
    departamento: fields.departamento.value,
    cargo: fields.cargo.value.trim() || null,
    salario: fields.salario.value ? Number(fields.salario.value) : null,
    estado: fields.estado.value,
  };

  const esEdicion = editandoId !== null;
  const peticion = esEdicion
    ? supabase.from('empleados').update(registro).eq('id', editandoId)
    : supabase.from('empleados').insert(registro);

  const { error } = await peticion;

  if (error) {
    const duplicado = error.code === '23505';
    alert(duplicado
      ? 'Ya existe un empleado con ese código o número de documento.'
      : 'No se pudo guardar el empleado. Revisa los datos e intenta de nuevo.');
    console.error(error);
    return;
  }

  cerrarModal();
  cargarEmpleados();
  actualizarDashboard();
});

cargarEmpleados();
