
/**
 * Clase que representa un archivo en la interfaz subido por el usuario.
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 */
class ArchiveItem extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        const fileName = this.getAttribute('data-file-name');
        const archiveItemId = this.getAttribute('data-archive-item-id');
        const iconClass = this.getAttribute('data-icon-class');
        const checkId = this.getAttribute('data-check-id');
        const spinnerId = this.getAttribute('data-spinner-id');
        const savedIconId = this.getAttribute('data-saved-icon-id');
        const deleteEvidenceButtonId = this.getAttribute('data-delete-evidence-button-id');

        this.innerHTML = `
<div id="${archiveItemId}" class="archive-item d-flex align-items-center justify-content-between p-2 mb-2">
    <i class="bi ${iconClass} me-2"></i>
    <div class="d-flex align-items-center">
        <i id="${checkId}" class="bi bi-check-circle-fill text-success me-2 d-none"></i>
        <span id="${spinnerId}" class="spinner-border spinner-border-sm me-2 d-none" role="status" aria-hidden="true"></span>
        <i id="${savedIconId}" class="bi bi-floppy-fill text-success me-2 d-none"></i>
        <span>${fileName.length > 25 ? fileName.substring(0, 12) + '...' + fileName.substring(fileName.length - 12) : fileName}</span>
    </div>
    <button id=${deleteEvidenceButtonId} type="button" class="btn-close" aria-label="Close" disabled></button>
</div>
        `;
    }
}

/**
 * Función que registra el elemento personalizado "archive-item".
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 */
const registerArchiveItem = () => {

    customElements.define('archive-item', ArchiveItem);
}

export { registerArchiveItem };