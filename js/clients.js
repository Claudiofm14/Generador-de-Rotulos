import { state, persistClientes } from './state.js';
import { escapeHtml, mostrarToast } from './utils.js';
import { renderizarVistaPrevia } from './preview.js';

export function actualizarContadorClientes() {
    document.getElementById('saved-clients-count').textContent = state.clientesGuardados.length;
}

export function renderizarDatalistClientes() {
    const datalist = document.getElementById('clientes-datalist');
    datalist.innerHTML = state.clientesGuardados.map(c =>
        `<option value="${escapeHtml(c.cliente)}">${escapeHtml(c.destino)}</option>`
    ).join('');
}

export function onClienteInput(valor) {
    state.cliente = valor;
    // Si coincide exactamente con un cliente guardado y el destino está vacío, autocompletar destino
    const match = state.clientesGuardados.find(
        c => c.cliente.toLowerCase() === valor.trim().toLowerCase()
    );
    const inputDestino = document.getElementById('input-destino');
    if (match && (!inputDestino.value.trim() || inputDestino.dataset.autoFilled === 'true')) {
        inputDestino.value = match.destino;
        inputDestino.dataset.autoFilled = 'true';
        state.destino = match.destino;
    } else {
        inputDestino.dataset.autoFilled = 'false';
    }
    renderizarVistaPrevia();
}

export function guardarClienteActual() {
    const cliente = document.getElementById('input-cliente').value.trim();
    const destino = document.getElementById('input-destino').value.trim();

    if (!cliente) {
        mostrarToast('Escribí el nombre del cliente primero', true);
        document.getElementById('input-cliente').focus();
        return;
    }

    const idx = state.clientesGuardados.findIndex(
        c => c.cliente.toLowerCase() === cliente.toLowerCase()
    );

    if (idx >= 0) {
        state.clientesGuardados[idx].destino = destino || state.clientesGuardados[idx].destino;
        mostrarToast('Cliente actualizado en historial');
    } else {
        state.clientesGuardados.unshift({
            cliente: cliente.toUpperCase(),
            destino: destino.toUpperCase()
        });
        mostrarToast('Cliente guardado para futuros pedidos');
    }

    persistClientes();
    actualizarContadorClientes();
    renderizarDatalistClientes();
}

export function eliminarClienteGuardado(index, event) {
    event.stopPropagation();
    state.clientesGuardados.splice(index, 1);
    persistClientes();
    actualizarContadorClientes();
    renderizarDatalistClientes();
    renderizarListaModalClientes(document.getElementById('buscar-cliente-modal').value);
}

export function seleccionarClienteGuardado(clienteObj) {
    document.getElementById('input-cliente').value = clienteObj.cliente;
    document.getElementById('input-destino').value = clienteObj.destino;
    document.getElementById('input-destino').dataset.autoFilled = 'true';
    state.cliente = clienteObj.cliente;
    state.destino = clienteObj.destino;
    cerrarModalClientes();
    renderizarVistaPrevia();
    mostrarToast(`Cargado: ${clienteObj.cliente}`);
}

export function abrirModalClientes() {
    document.getElementById('buscar-cliente-modal').value = '';
    renderizarListaModalClientes('');
    const modal = document.getElementById('modal-clientes');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => document.getElementById('buscar-cliente-modal').focus(), 50);
}

export function cerrarModalClientes() {
    const modal = document.getElementById('modal-clientes');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

export function renderizarListaModalClientes(filtro) {
    const container = document.getElementById('lista-clientes-modal');
    const q = (filtro || '').toLowerCase().trim();
    const filtrados = state.clientesGuardados.filter(c =>
        c.cliente.toLowerCase().includes(q) || c.destino.toLowerCase().includes(q)
    );

    if (filtrados.length === 0) {
        container.innerHTML = `<div class="text-center py-8 text-slate-400 text-sm">No se encontraron clientes guardados.</div>`;
        return;
    }

    container.innerHTML = filtrados.map((c, idx) => `
        <div onclick='seleccionarClienteGuardado(${JSON.stringify(c).replace(/'/g, "&#39;")})' 
             class="p-3 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-amber-50/50 cursor-pointer flex items-center justify-between gap-3 transition-all group">
            <div>
                <div class="font-extrabold text-sm text-slate-900 group-hover:text-black">${escapeHtml(c.cliente)}</div>
                <div class="text-xs font-semibold text-slate-500 mt-0.5 flex items-center gap-1">
                    <i data-lucide="map-pin" class="w-3 h-3"></i>
                    <span>${escapeHtml(c.destino || 'Sin destino definido')}</span>
                </div>
            </div>
            <button onclick="eliminarClienteGuardado(${idx}, event)" title="Eliminar de guardados" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        </div>
    `).join('');
    lucide.createIcons();
}

export function setDestinoRapido(texto) {
    const input = document.getElementById('input-destino');
    input.value = texto;
    input.dataset.autoFilled = 'false';
    state.destino = texto;
    renderizarVistaPrevia();
    input.focus();
}
