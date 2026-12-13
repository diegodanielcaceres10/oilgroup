import { Routes } from '@angular/router';
import { SuperAdminAuthGuard } from '../../_shared/auth/super-admin-auth.guard';
import { SystemGuard } from '../../_shared/auth/system.guard';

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
