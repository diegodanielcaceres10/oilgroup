import { NgClass } from '@angular/common';
import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { LoadService } from '../../_shared/service/load.service';

@Component({
    selector: 'app-load',
    templateUrl: './load.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgClass]
})
export class LoadComponent implements OnInit {

    @Input() color = false
    loading = true

    constructor(
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        this.LoadService.changeStatus.subscribe(data => {
            this.loading = data
        })
    }

}
