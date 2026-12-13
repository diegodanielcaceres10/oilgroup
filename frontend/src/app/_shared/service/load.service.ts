import { Service, Output, EventEmitter } from '@angular/core';

@Service()
export class LoadService {

    @Output() changeStatus = new EventEmitter<boolean>()

    change(data: boolean) {
        this.changeStatus.emit(data)
    }
}
