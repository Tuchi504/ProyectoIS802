
class ArchiveItem extends HTMLElement {

    connectedCallback() {

        const fileName = this.getAttribute('data-file-name');
        const archiveItemId = this.getAttribute('data-archive-item-id');
        const iconClass = this.getAttribute('data-icon-class');
        const checkId = this.getAttribute('data-check-id');
        const spinnerId = this.getAttribute('data-spinner-id');
        const savedIconId = this.getAttribute('data-saved-icon-id');

        this.outerHTML = `
<div id="${archiveItemId}" class="archive-item d-flex align-items-center justify-content-between p-2 mb-2">
    <i class="bi ${iconClass} me-2"></i>
    <div class="d-flex align-items-center">
        <i id="${checkId}" class="bi bi-check-circle-fill text-success me-2 d-none"></i>
        <span id="${spinnerId}" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        <i id="${savedIconId}" class="bi bi-floppy-fill text-success me-2 d-none"></i>
        <span>${fileName.length > 20 ? fileName.substring(0, 10) + '...' + fileName.substring(fileName.length - 10) : fileName}</span>
    </div>
    <button type="button" class="btn-close" aria-label="Close"></button>
</div>
        `;
    }
}

const registerArchiveItem = () => {

    customElements.define('archive-item', ArchiveItem);
}

export { registerArchiveItem };