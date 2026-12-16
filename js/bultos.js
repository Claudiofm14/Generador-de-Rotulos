import { state, generarId, getTotalBultos } from './state.js';
import { escapeHtml, mostrarToast } from './utils.js';
import { renderizarVistaPrevia } from './preview.js';

export function renderizarEditorBultos() {
    const container = document.getElementById('bultos-editor-list');
    const totalCalculado = getTotalBultos();

    document.getElementById('badge-resumen-bultos').textContent =
        `${state.bultos.length} ${state.bultos.length === 1 ? 'Bulto cargado' : 'Bultos cargados'}`;
    document.getElementById('btn-print-count').textContent = state.bultos.length;

    container.innerHTML = state.bultos.map((bulto, idx) => {
        const num = idx + 1;
        return `
        <div class="bg-slate-50 border-2 border-slate-200 focus-within:border-slate-900 rounded-xl p-3 transition-colors shadow-2xs">
            <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                    <span class="bg-slate-900 text-amber-400 font-mono-num font-extrabold text-xs px-2.5 py-1 rounded-md">
                        BULTO ${num} / ${totalCalculado}
                    </span>
                    <button type="button" onclick="toggleFragilBulto(${idx})" 
                        class="text-[11px] font-bold px-2 py-0.5 rounded border transition-colors cursor-pointer ${bulto.fragil ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-500 border-slate-300 hover:text-slate-800'}">
                        ${bulto.fragil ? '⚠ FRÁGIL' : '+ Frágil'}
                    </button>
                </div>
                <div class="flex items-center gap-1">
                    <button type="button" onclick="duplicarBulto(${idx})" title="Duplicar este bulto con su mismo contenido" 
                        class="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white hover:bg-amber-100 border border-slate-300 px-2 py-1 rounded-md transition-colors cursor-pointer">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        <span>Duplicar</span>
                    </button>
                    <button type="button" onclick="eliminarBulto(${idx})" title="Eliminar bulto" 
                        class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
            <textarea rows="2" 
                oninput="actualizarContenidoBulto(${idx}, this.value)"
                placeholder="Detalle para control interno (Ej: 10 rollos film stretch, 4 cajas bolsas 40x50...)"
                class="bulto-contenido-input w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 rounded-lg text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none resize-y">${escapeHtml(bulto.contenido)}</textarea>
        </div>
        `;
    }).join('');

    lucide.createIcons();
}

export function agregarBulto(contenidoInicial = '', fragilInicial = false) {
    const nuevoBulto = {
        id: generarId(),
        contenido: contenidoInicial,
        fragil: fragilInicial
    };
    state.bultos.push(nuevoBulto);
    renderizarEditorBultos();
    renderizarVistaPrevia();

    // Enfocar el textarea del nuevo bulto automáticamente
    setTimeout(() => {
        const inputs = document.querySelectorAll('.bulto-contenido-input');
        if (inputs.length > 0) {
            inputs[inputs.length - 1].focus();
        }
    }, 30);
}

export function duplicarBulto(index) {
    const origen = state.bultos[index];
    if (!origen) return;
    const copia = {
        id: generarId(),
        contenido: origen.contenido,
        fragil: origen.fragil
    };
    state.bultos.splice(index + 1, 0, copia);
    renderizarEditorBultos();
    renderizarVistaPrevia();
    mostrarToast(`Bulto ${index + 1} duplicado`);
}

export function duplicarUltimoBulto() {
    if (state.bultos.length === 0) {
        agregarBulto();
        return;
    }
    duplicarBulto(state.bultos.length - 1);
}

export function eliminarBulto(index) {
    if (state.bultos.length <= 1) {
        // Si es el único, solo limpiamos su contenido
        state.bultos[0].contenido = '';
        state.bultos[0].fragil = false;
        renderizarEditorBultos();
        renderizarVistaPrevia();
        return;
    }
    state.bultos.splice(index, 1);
    renderizarEditorBultos();
    renderizarVistaPrevia();
}

export function actualizarContenidoBulto(index, valor) {
    if (state.bultos[index]) {
        state.bultos[index].contenido = valor;
        renderizarVistaPrevia();
    }
}

export function toggleFragilBulto(index) {
    if (state.bultos[index]) {
        state.bultos[index].fragil = !state.bultos[index].fragil;
        renderizarEditorBultos();
        renderizarVistaPrevia();
    }
}
