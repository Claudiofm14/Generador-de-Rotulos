import { state, getTotalBultos } from './state.js';
import { escapeHtml } from './utils.js';

export function renderizarVistaPrevia() {
    const container = document.getElementById('rotulos-container');
    const totalBultos = getTotalBultos();
    const clienteDisplay = state.cliente.trim() || 'NOMBRE DEL CLIENTE';
    const isClientePlaceholder = !state.cliente.trim();
    const destinoDisplay = state.destino.trim() || 'DESTINO / TRANSPORTE';
    const isDestinoPlaceholder = !state.destino.trim();
    const remitenteDisplay = state.remitente.trim() || 'EXPEDICIÓN';

    container.innerHTML = state.bultos.map((bulto, idx) => {
        const numBulto = idx + 1;
        const esFragil = state.fragilGlobal || bulto.fragil;
        const contenidoTexto = bulto.contenido.trim();

        return `
        <article class="rotulo-card">
            <!-- ENCABEZADO DEL RÓTULO -->
            <div class="border-b-2 border-black pb-2 flex items-center justify-between gap-2">
                <div>
                    <div class="text-[11px] font-black uppercase tracking-widest text-neutral-600">REMITENTE</div>
                    <div class="text-base sm:text-lg font-black tracking-tight uppercase leading-none">${escapeHtml(remitenteDisplay)}</div>
                </div>
                <div class="text-right">
                    <div class="text-xs font-bold">FECHA: <span class="font-mono-num font-extrabold">${escapeHtml(state.fecha || '-')}</span></div>
                    ${state.remito.trim() ? `<div class="text-xs font-extrabold mt-0.5 bg-black text-white px-2 py-0.5 inline-block">REM/PED: ${escapeHtml(state.remito.trim())}</div>` : ''}
                </div>
            </div>

            <!-- BLOQUE PRINCIPAL: CLIENTE Y DESTINO -->
            <div class="my-2 flex-1 flex flex-col justify-center space-y-2.5">
                <!-- CLIENTE -->
                <div>
                    <div class="text-[10px] font-black uppercase tracking-widest text-neutral-600">DESTINATARIO / CLIENTE:</div>
                    <div class="titulo-cliente text-2xl sm:text-3xl font-black uppercase leading-tight break-words ${isClientePlaceholder ? 'text-neutral-300' : 'text-black'}">
                        ${escapeHtml(clienteDisplay)}
                    </div>
                </div>

                <!-- DESTINO / TRANSPORTE -->
                <div class="bg-neutral-100 border-l-4 border-black pl-2.5 py-1.5">
                    <div class="text-[10px] font-black uppercase tracking-widest text-neutral-600">DESTINO / TRANSPORTE:</div>
                    <div class="titulo-destino text-lg sm:text-xl font-extrabold uppercase leading-snug break-words ${isDestinoPlaceholder ? 'text-neutral-300' : 'text-black'}">
                        ${escapeHtml(destinoDisplay)}
                    </div>
                </div>

                <!-- CONTENIDO DEL PAQUETE (PARA CONTROL) -->
                <div class="border-2 border-dashed border-neutral-500 p-2 flex-1 flex flex-col justify-between min-h-[68px]">
                    <div>
                        <div class="text-[10px] font-black uppercase tracking-wider text-neutral-600 mb-0.5">CONTENIDO / INDICACIONES DE CONTROL:</div>
                        <div class="texto-contenido text-sm sm:text-base font-bold leading-snug whitespace-pre-line ${!contenidoTexto ? 'text-neutral-400 italic font-normal' : 'text-black'}">
                            ${contenidoTexto ? escapeHtml(contenidoTexto) : 'Sin detalle específico cargado para este bulto.'}
                        </div>
                    </div>
                    ${esFragil ? `
                    <div class="mt-1.5 pt-1 border-t border-black flex items-center justify-center gap-1.5 font-black text-xs sm:text-sm tracking-widest uppercase bg-black text-white py-0.5">
                        <span>⚠ ATENCIÓN: MERCADERÍA FRÁGIL - MANIPULAR CON CUIDADO ⚠</span>
                    </div>` : ''}
                </div>
            </div>

            <!-- PIE DEL RÓTULO: NÚMERO DE BULTO GIGANTE Y CONTROL -->
            <div class="border-t-2 border-black pt-2 flex items-end justify-between gap-2">
                <div class="text-[11px] font-bold text-neutral-700 leading-tight">
                    <div>CONTROLÓ: ______________</div>
                    <div class="mt-1">RECIBIÓ: _______________</div>
                </div>

                <div class="badge-bulto bg-black text-white px-3.5 py-1.5 font-mono-num text-xl sm:text-2xl font-black tracking-tight flex items-baseline gap-1.5">
                    <span class="text-xs font-sans font-bold uppercase tracking-wider text-neutral-300">BULTO</span>
                    <span>${numBulto}</span>
                    <span class="text-base font-normal text-neutral-300">DE</span>
                    <span>${totalBultos}</span>
                </div>
            </div>
        </article>
        `;
    }).join('');
}
