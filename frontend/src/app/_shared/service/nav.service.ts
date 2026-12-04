import { Injectable, Output, EventEmitter } from '@angular/core';
import { NavPage } from '../models/nav';

@Injectable({
    providedIn: 'root'
})
export class NavService {

    @Output() pageSelected = new EventEmitter<NavPage>()

    page(data: NavPage) {
        this.pageSelected.emit(data)
    }
}
