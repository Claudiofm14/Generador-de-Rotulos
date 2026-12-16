import { state, cargarConfiguracionGuardada } from './state.js';
import { renderizarDatalistClientes, actualizarContadorClientes, onClienteInput, guardarClienteActual, abrirModalClientes, cerrarModalClientes, renderizarListaModalClientes, seleccionarClienteGuardado, eliminarClienteGuardado, setDestinoRapido } from './clients.js';
import { renderizarEditorBultos, agregarBulto, duplicarBulto, duplicarUltimoBulto, eliminarBulto, actualizarContenidoBulto, toggleFragilBulto } from './bultos.js';
import { renderizarVistaPrevia } from './preview.js';
import { actualizarEstado, guardarRemitente, cambiarFormatoImpresion, imprimirRotulos, solicitarLimpiarPedido, cerrarModalLimpiar, confirmarLimpiarPedido } from './actions.js';

// Exponer funciones usadas por atributos onclick/oninput del HTML
Object.assign(window, {
    onClienteInput,
    guardarClienteActual,
    abrirModalClientes,
    cerrarModalClientes,
    renderizarListaModalClientes,
    seleccionarClienteGuardado,
    eliminarClienteGuardado,
    setDestinoRapido,
    agregarBulto,
    duplicarBulto,
    duplicarUltimoBulto,
    eliminarBulto,
    actualizarContenidoBulto,
    toggleFragilBulto,
    actualizarEstado,
    guardarRemitente,
    cambiarFormatoImpresion,
    imprimirRotulos,
    solicitarLimpiarPedido,
    cerrarModalLimpiar,
    confirmarLimpiarPedido
});

window.addEventListener('DOMContentLoaded', () => {
    cargarConfiguracionGuardada();
    document.getElementById('input-fecha').value = state.fecha;
    document.getElementById('input-remitente').value = state.remitente;
    document.getElementById('print-format-select').value = state.formato;
    cambiarFormatoImpresion(state.formato, false);

    actualizarContadorClientes();
    renderizarDatalistClientes();
    renderizarEditorBultos();
    renderizarVistaPrevia();
    lucide.createIcons();
});
