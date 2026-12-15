import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadService } from '../shared/services/load.service';
import { HeaderComponent } from '../shared/ui/header/header.component';
import { LoadComponent } from '../shared/ui/load/load.component';
import { NavComponent } from '../shared/ui/nav/nav.component';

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
