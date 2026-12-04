import { Injectable, Output, EventEmitter } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LoadService {

    @Output() changeStatus = new EventEmitter<boolean>()

    change(data: boolean) {
        this.changeStatus.emit(data)
    }
}
