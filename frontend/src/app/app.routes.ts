import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth/auth.guard';
import { LicenseAuthGuard } from './core/auth/license-auth.guard';
import { NoAuthGuard } from './core/auth/no-auth.guard';
import { SuperAdminAuthGuard } from './core/auth/super-admin-auth.guard';

export const appRoutes: Routes = [
    {
        path: "login", canActivate: [NoAuthGuard], loadComponent: () => import("./features/login/login.component").then(m => m.LoginComponent),
    },
    {
        path: "panel", canActivate: [AuthGuard],
        loadComponent: () => import("./shared/ui/panel/panel.component").then(m => m.PanelComponent),
        children: [
            {
                path: "", loadComponent: () => import("./features/home/home.component").then(m => m.HomeComponent),
            },
            {
                path: "articulos", canActivate: [LicenseAuthGuard], loadChildren: () => import("./features/articles/articles.routes").then(m => m.articlesRoutes),
            },
            {
                path: "clientes", canActivate: [LicenseAuthGuard], loadChildren: () => import("./features/customers/customers.routes").then(m => m.customersRoutes),
            },
            {
                path: "proveedores", canActivate: [LicenseAuthGuard], loadChildren: () => import("./features/providers/providers.routes").then(m => m.providersRoutes),
            },
            {
                path: "usuarios", canActivate: [LicenseAuthGuard], loadChildren: () => import("./features/users/users.routes").then(m => m.usersRoutes),
            },
            {
                path: "licencia", loadChildren: () => import("./features/license/license.routes").then(m => m.licenseRoutes),
            },
            {
                path: "reporte/pagos/:page", canActivate: [LicenseAuthGuard, SuperAdminAuthGuard], loadComponent: () => import("./features/home/report.component").then(m => m.ReportComponent),
            },
            {
                path: "reporte/actividades/:page", canActivate: [LicenseAuthGuard, SuperAdminAuthGuard], loadComponent: () => import("./features/home/report.component").then(m => m.ReportComponent),
            },
        ],
    },
    { path: "**", redirectTo: "login", pathMatch: "full" }
];
