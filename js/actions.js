import { state, obtenerFechaHoy, generarId, persistFormato, persistRemitente, persistClientes } from './state.js';
import { mostrarToast } from './utils.js';
import { renderizarEditorBultos } from './bultos.js';
import { renderizarVistaPrevia } from './preview.js';
import { renderizarDatalistClientes, actualizarContadorClientes } from './clients.js';

export function actualizarEstado() {
    state.cliente = document.getElementById('input-cliente').value;
    state.destino = document.getElementById('input-destino').value;
    state.remito = document.getElementById('input-remito').value;
    state.fecha = document.getElementById('input-fecha').value;
    state.totalManual = document.getElementById('input-total-manual').value;
    state.fragilGlobal = document.getElementById('check-fragil-global').checked;

    renderizarEditorBultos();
    renderizarVistaPrevia();
}

export function guardarRemitente(val) {
    state.remitente = val;
    persistRemitente();
    renderizarVistaPrevia();
}

export function cambiarFormatoImpresion(formato, guardar = true) {
    state.formato = formato;
    const container = document.getElementById('rotulos-container');
    const label = document.getElementById('preview-format-label');

   
    container.classList.remove('preview-a4-2', 'preview-a4-4', 'preview-termica');
    document.body.classList.remove('print-mode-a4-2', 'print-mode-a4-4', 'print-mode-termica');

    if (formato === 'a4-2') {
        container.classList.add('preview-a4-2');
        document.body.classList.add('print-mode-a4-2');
        label.textContent = 'Formato: Hoja A4 (2 rótulos grandes por página)';
    } else if (formato === 'a4-4') {
        container.classList.add('preview-a4-4');
        document.body.classList.add('print-mode-a4-4');
        label.textContent = 'Formato: Hoja A4 (4 rótulos medianos por página)';
    } else if (formato === 'termica') {
        container.classList.add('preview-termica');
        document.body.classList.add('print-mode-termica');
        label.textContent = 'Formato: Etiqueta Térmica 10x15 cm (1 por etiqueta)';
    }

    if (guardar) {
        persistFormato();
    }
}

export function imprimirRotulos() {
    // Si el cliente escribió datos nuevos, guardamos automáticamente en historial si tiene cliente y destino
    const clienteVal = document.getElementById('input-cliente').value.trim();
    const destinoVal = document.getElementById('input-destino').value.trim();
    if (clienteVal && destinoVal) {
        const existe = state.clientesGuardados.some(c => c.cliente.toLowerCase() === clienteVal.toLowerCase());
        if (!existe) {
            state.clientesGuardados.unshift({
                cliente: clienteVal.toUpperCase(),
                destino: destinoVal.toUpperCase()
            });
            persistClientes();
            actualizarContadorClientes();
            renderizarDatalistClientes();
        }
    }

    window.print();
}

export function solicitarLimpiarPedido() {
    const modal = document.getElementById('modal-confirmar-limpiar');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

export function cerrarModalLimpiar() {
    const modal = document.getElementById('modal-confirmar-limpiar');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

export function confirmarLimpiarPedido() {
    document.getElementById('input-cliente').value = '';
    document.getElementById('input-destino').value = '';
    document.getElementById('input-destino').dataset.autoFilled = 'false';
    document.getElementById('input-remito').value = '';
    document.getElementById('input-total-manual').value = '';
    document.getElementById('input-fecha').value = obtenerFechaHoy();
    document.getElementById('check-fragil-global').checked = false;

    state.cliente = '';
    state.destino = '';
    state.remito = '';
    state.totalManual = '';
    state.fecha = obtenerFechaHoy();
    state.fragilGlobal = false;
    state.bultos = [{ id: generarId(), contenido: '', fragil: false }];

    cerrarModalLimpiar();
    renderizarEditorBultos();
    renderizarVistaPrevia();
    document.getElementById('input-cliente').focus();
    mostrarToast('Formulario listo para nuevo pedido');
}
