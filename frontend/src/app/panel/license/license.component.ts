import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavService } from '../../shared/services/nav.service';
import { LoadService } from '../../shared/services/load.service';

@Component({
    selector: 'app-license',
    templateUrl: './license.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterOutlet]
})
export class LicenseComponent implements OnInit {

    constructor(
        private NavService: NavService,
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        this.LoadService.change(true)
        setTimeout(() => {
            this.NavService.page({ page: "license", subpage: "" })
        }, 0)
    }

}
