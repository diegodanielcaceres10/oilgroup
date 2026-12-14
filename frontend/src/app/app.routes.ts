import { Routes } from '@angular/router';
import { AuthGuard } from './_shared/auth/auth.guard';
import { NoAuthGuard } from './_shared/auth/no-auth.guard';

import { LoginComponent } from './login/login.component';

export const appRoutes: Routes = [
    {
        path: "login", canActivate: [NoAuthGuard], component: LoginComponent,
    },
    {
        path: "panel", canActivate: [AuthGuard], loadChildren: () => import("./panel/panel.routes").then(m => m.panelRoutes),
    },
    { path: "**", redirectTo: "login", pathMatch: "full" }
];
