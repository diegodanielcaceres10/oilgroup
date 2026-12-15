import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, ElementRef, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { NavService } from 'src/app/_shared/service/nav.service';
import { LoadService } from '../../_shared/service/load.service';

import { Session } from '../../core/auth/session.model';
import { NavItem } from '../../_shared/models/nav.model';
@Component({
    selector: 'app-nav',
    templateUrl: './nav.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgClass]
})
export class NavComponent implements OnInit {

    @ViewChild("logo") logo!: ElementRef;
    access = {} as Session
    items: NavItem[] = [
        {
            name: "home",
            icon: "fas fa-th-large",
            label: "Inicio",
            link: "/panel",
        },
        {
            name: "article",
            icon: "fas fa-box",
            label: "Articulos",
            subs: [
                {
                    access: ["Super Administrador", "Administrador"],
                    name: "articles",
                    link: "/panel/articulos/1",
                    icon: "fas fa-box-open",
                    label: "Articulos",
                },
                {
                    name: "prices",
                    link: "/panel/articulos/precios/1",
                    icon: "fas fa-dollar-sign",
                    label: "Precios",
                },
                {
                    name: "stock",
                    link: "/panel/articulos/stock/1",
                    icon: "fas fa-tasks",
                    label: "Stock",
                },
                {
                    access: ["Super Administrador", "Administrador"],
                    name: "brands",
                    link: "/panel/articulos/marcas/1",
                    icon: "fas fa-star",
                    label: "Marcas",
                },
                {
                    access: ["Super Administrador", "Administrador"],
                    name: "categories",
                    link: "/panel/articulos/categorias/1",
                    icon: "fas fa-tag",
                    label: "Categorías",
                },
            ],
            license: true,
        },
        {
            name: "customer",
            icon: "fas fa-user-tie",
            label: "Clientes",
            subs: [
                {
                    name: "customers",
                    link: "/panel/clientes/1",
                    icon: "fas fa-user-friends",
                    label: "Clientes",
                },
                {
                    name: "pending",
                    link: "/panel/clientes/ventas/pendientes/1",
                    icon: "fas fa-thumbtack",
                    label: "Ventas Pendientes",
                },
                {
                    name: "ready",
                    link: "/panel/clientes/ventas/listas/1",
                    icon: "fas fa-bell",
                    label: "Ventas Listas",
                },
                {
                    access: ["Super Administrador", "Administrador"],
                    name: "billing",
                    link: "/panel/clientes/ventas/facturacion/1",
                    icon: "fas fa-bell",
                    label: "Facturas Pendientes",
                },
            ],
            license: true,
        },
        {
            access: ["Super Administrador", "Administrador"],
            name: "provider",
            icon: "fas fa-truck",
            label: "Proveedores",
            link: "/panel/proveedores/1",
            license: true,
        },
        {
            access: ["Super Administrador"],
            name: "user",
            icon: "fas fa-user-shield",
            label: "Usuarios",
            link: "/panel/usuarios/1",
            license: true,
        },
        {
            access: ["Super Administrador"],
            name: "license",
            icon: "fas fa-info-circle",
            label: "Licencia",
            link: "/panel/licencia/1",
        },
    ]
    menuselected = ""
    pageselected: string | undefined = ""

    constructor(
        private Router: Router,
        private AuthService: AuthService,
        private NavService: NavService,
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        try {
            this.NavService.pageSelected.subscribe(data => {
                this.menuselected = data.page
                this.pageselected = data.subpage
            })
            this.access = this.AuthService.getUser()
        } catch (e: unknown) {
            console.error("Error", e)
        }
    }

    redirect(link: string, name: string, subname?: string) {
        try {
            this.menuselected = name
            this.pageselected = subname
            if (this.menuselected != name || this.pageselected != subname) this.LoadService.change(true);
            setTimeout(() => {
                if (this.logo && this.logo.nativeElement) {
                    this.logo.nativeElement.focus();
                }
            }, 0);
            this.Router.navigateByUrl(link);
        } catch (e: unknown) {
            console.error("Error", e)
        }
    }

}
