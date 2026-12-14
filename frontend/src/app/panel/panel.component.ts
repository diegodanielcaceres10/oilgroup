import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadService } from '../_shared/service/load.service';
import { HeaderComponent } from '../utils/header/header.component';
import { LoadComponent } from '../utils/load/load.component';
import { NavComponent } from '../utils/nav/nav.component';

@Component({
    selector: 'app-panel',
    templateUrl: './panel.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [HeaderComponent, LoadComponent, NavComponent, RouterOutlet]
})
export class PanelComponent implements OnInit {

    constructor(
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        this.LoadService.change(true)
    }

}
