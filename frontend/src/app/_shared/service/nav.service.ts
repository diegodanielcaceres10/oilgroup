import { Service, Output, EventEmitter } from '@angular/core';
import { NavPage } from '../models/nav.model';

@Service()
export class NavService {

    @Output() pageSelected = new EventEmitter<NavPage>()

    page(data: NavPage) {
        this.pageSelected.emit(data)
    }
}
