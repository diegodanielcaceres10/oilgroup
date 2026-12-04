import { Injectable, Output, EventEmitter } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class HeaderService {

    @Output() showSuccessAlert = new EventEmitter<string>()
    @Output() showErrorAlert = new EventEmitter<string>()
    @Output() setBuyCart = new EventEmitter<unknown>()
    @Output() setSaleCart = new EventEmitter<unknown>()

    showSuccess(data: string) {
        this.showSuccessAlert.emit(data)
    }

    showError(data: string) {
        this.showErrorAlert.emit(data)
    }
}
