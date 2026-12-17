import { Service } from '@angular/core';

const REVOKE_DELAY_MS = 60_000;

@Service()
export class PdfViewerService {
    /** Opens a PDF in a new tab without giving it access to this window, then releases the object URL. */
    openPdf(content: BlobPart): void {
        const objectUrl = URL.createObjectURL(new Blob([content], { type: 'application/pdf' }));
        window.open(objectUrl, '_blank', 'noopener');
        setTimeout(() => URL.revokeObjectURL(objectUrl), REVOKE_DELAY_MS);
    }
}
