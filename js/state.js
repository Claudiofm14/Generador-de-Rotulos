import { STORAGE_KEY_CLIENTES, STORAGE_KEY_REMITENTE, STORAGE_KEY_FORMATO, CLIENTES_DEFAULT } from './config.js';

export function generarId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}

export function obtenerFechaHoy() {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

export const state = {
    remitente: 'ELIPLAST S.R.L.',
    cliente: '',
    destino: '',
    remito: '',
    fecha: obtenerFechaHoy(),
    totalManual: '',
    fragilGlobal: false,
    formato: 'a4-2', // 'a4-2' | 'a4-4' | 'termica'
    bultos: [
        { id: generarId(), contenido: '', fragil: false }
    ],
    clientesGuardados: []
};

export function cargarConfiguracionGuardada() {
    try {
        const savedClients = localStorage.getItem(STORAGE_KEY_CLIENTES);
        if (savedClients) {
            state.clientesGuardados = JSON.parse(savedClients);
        } else {
            state.clientesGuardados = [...CLIENTES_DEFAULT];
            localStorage.setItem(STORAGE_KEY_CLIENTES, JSON.stringify(state.clientesGuardados));
        }

        const savedRemitente = localStorage.getItem(STORAGE_KEY_REMITENTE);
        if (savedRemitente) state.remitente = savedRemitente;

        const savedFormato = localStorage.getItem(STORAGE_KEY_FORMATO);
        if (savedFormato) state.formato = savedFormato;
    } catch (e) {
        console.error("Error leyendo localStorage:", e);
        state.clientesGuardados = [...CLIENTES_DEFAULT];
    }
}

export function persistClientes() {
    try {
        localStorage.setItem(STORAGE_KEY_CLIENTES, JSON.stringify(state.clientesGuardados));
    } catch (e) {}
}

export function persistRemitente() {
    try {
        localStorage.setItem(STORAGE_KEY_REMITENTE, state.remitente);
    } catch (e) {}
}

export function persistFormato() {
    try {
        localStorage.setItem(STORAGE_KEY_FORMATO, state.formato);
    } catch (e) {}
}

export function getTotalBultos() {
    const manual = parseInt(state.totalManual, 10);
    if (!isNaN(manual) && manual > 0) {
        return manual;
    }
    return state.bultos.length;
}
