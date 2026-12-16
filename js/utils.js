export function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

let toastTimeout;
export function mostrarToast(mensaje, esAlerta = false) {
    const toast = document.getElementById('toast-notification');
    const msgEl = document.getElementById('toast-message');
    msgEl.textContent = mensaje;

    toast.classList.remove('translate-y-20', 'opacity-0');
    if (esAlerta) {
        toast.classList.add('border-amber-500');
    } else {
        toast.classList.remove('border-amber-500');
    }

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 2600);
}
