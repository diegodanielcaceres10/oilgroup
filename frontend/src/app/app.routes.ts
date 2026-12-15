import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth/auth.guard';
import { NoAuthGuard } from './core/auth/no-auth.guard';

export const appRoutes: Routes = [
    {
        path: "login", canActivate: [NoAuthGuard], loadComponent: () => import("./features/login/login.component").then(m => m.LoginComponent),
    },
    {
        path: "panel", canActivate: [AuthGuard], loadChildren: () => import("./panel/panel.routes").then(m => m.panelRoutes),
    },
    { path: "**", redirectTo: "login", pathMatch: "full" }
];
