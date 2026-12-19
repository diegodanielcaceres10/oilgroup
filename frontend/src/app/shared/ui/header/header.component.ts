import { formatDate } from '@angular/common';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';
import { HeaderService } from 'src/app/shared/services/header.service';
import { trigger, style, animate, transition } from '@angular/animations';

import { Alert } from '../../models/alert.model';
import { Session } from '../../../core/auth/session.model';
@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    animations: [
        trigger('alert', [
            transition(':enter', [
                style({ transform: "translateX(100%)" }), animate('.5s ease', style({ transform: "none" }))
            ]),
            transition(':leave', [
                style({ transform: "none" }), animate('.5s ease', style({ transform: "translateX(100%)" }))
            ])
        ]),
    ],
    changeDetection: ChangeDetectionStrategy.Eager
})
export class HeaderComponent implements OnInit {

    access = {} as Session
    alerts: Alert[] = []
    alert: Partial<Alert> = {}
    show = false

    constructor(
        private AuthService: AuthService,
        private HeaderService: HeaderService,
    ) { }

    ngOnInit(): void {
        try {
            this.HeaderService.showSuccessAlert.subscribe(data => {
                this.alerts.push({
                    // Numeric patterns do not depend on the locale, so the built-in 'en-US' data is enough.
                    time: formatDate(new Date(), "HH:mm", "en-US"),
                    type: "success",
                    text: data,
                });
                this.alert.type = "success";
                this.alert.text = data;
                setTimeout(() => {
                    this.alert = {};
                }, 5000);
            });
            this.HeaderService.showErrorAlert.subscribe(data => {
                this.alerts.push({
                    type: "error",
                    text: data,
                });
                this.alert.type = "error";
                this.alert.text = data;
                setTimeout(() => {
                    this.alert = {};
                }, 5000);
            });
            this.access = this.AuthService.getUser();
        } catch (e) {
            console.error("Error", e);
        }
    }

    async logout() {
        this.AuthService.logOut();
    }

}
