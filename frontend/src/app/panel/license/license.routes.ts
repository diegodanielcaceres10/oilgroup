import { Routes } from '@angular/router';
import { SuperAdminAuthGuard } from '../../core/auth/super-admin-auth.guard';
import { SystemGuard } from '../../core/auth/system.guard';

import { LicenseComponent } from './license.component';
import { ListComponent } from './list/list.component';
import { PaymentsComponent } from './payments/payments.component';

export const licenseRoutes: Routes = [
    {
        path: "", canActivate: [SuperAdminAuthGuard], component: LicenseComponent, children: [
            {
                path: ":page", component: ListComponent,
            },
            {
                path: ":id/:page", canActivate: [SystemGuard], component: PaymentsComponent,
            },
        ],
    },
];
