import { Service, Output, EventEmitter } from '@angular/core';

@Service()
export class HeaderService {

    @Output() showSuccessAlert = new EventEmitter<string>()
    @Output() showErrorAlert = new EventEmitter<string>()
    showSuccess(data: string) {
        this.showSuccessAlert.emit(data)
    }

    showError(data: string) {
        this.showErrorAlert.emit(data)
    }
}
