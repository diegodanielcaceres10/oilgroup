import { RouterOutlet } from '@angular/router';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NavService } from '../../shared/services/nav.service';
import { LoadService } from '../../shared/services/load.service';

@Component({
    selector: 'app-users',
    templateUrl: './users.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterOutlet]
})
export class UsersComponent implements OnInit {

    constructor(
        private NavService: NavService,
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        this.LoadService.change(true)
        setTimeout(() => {
            this.NavService.page({ page: "user", subpage: "" })
        }, 0)
    }

}
