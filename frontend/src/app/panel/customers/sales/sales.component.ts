import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { SaleService } from '../../../_shared/service/sale.service';
import { NavService } from '../../../_shared/service/nav.service';
import { HeaderService } from '../../../_shared/service/header.service';
import { LoadService } from '../../../_shared/service/load.service';
import { Location, CurrencyPipe, DatePipe, NgClass } from '@angular/common';

import { Session } from '../../../core/auth/session.model';
import { SaleFilter, SaleRow } from '../../../_shared/models/sale.model';
@Component({
    selector: 'app-sales',
    templateUrl: './sales.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [CurrencyPipe, DatePipe, NgClass, RouterLink]
})
export class SalesComponent implements OnInit {

    access = {} as Session
    paging = false
    path = ""
    filter: Record<string, string> = {
        "pendientes": "pending",
        "listas": "ready",
        "facturacion": "billing",
    }
    filters: SaleFilter[] = []
    sales: SaleRow[] = []
    salesView: SaleRow[] = []
    page = 1
    pages = 1
    maxitems = 20

    constructor(
        private ActivatedRoute: ActivatedRoute,
        private AuthService: AuthService,
        private SaleService: SaleService,
        private NavService: NavService,
        private HeaderService: HeaderService,
        private LoadService: LoadService,
        private Location: Location,
    ) { }

    ngOnInit(): void {
        try {
            this.LoadService.change(true)
            setTimeout(() => {
                this.NavService.page({ page: "customer", subpage: this.filter[this.path] })
            }, 0)
            this.access = this.AuthService.getUser()
            this.path = this.ActivatedRoute.snapshot.url[1].path
            this.page = parseInt(this.ActivatedRoute.snapshot.params["page"])
            this.LoadService.change(true)
            const filter = this.filters
            if (this.path == "facturacion") {
                filter.push({ name: "billing", value: 1 }, { name: "billing_date", type: "null", value: "null" })
            } else if (this.path == "pendientes") {
                filter.push({ name: "status", value: "Pendiente" })
            } else if (this.path == "listas") {
                filter.push({ name: "status", value: "Lista" })
            }
            if (["Super Administrador", "Administrador"].indexOf(this.access.role) == -1) {
                filter.push({ name: "user", parent: "s", value: this.access.username })
            }
            this.SaleService.getAll({ filter: filter }).then((res) => {
                if (res.status == "success") {
                    setTimeout(() => {
                        this.sales = res.data
                        this.changePage(this.page)
                        this.LoadService.change(false)
                    }, 100)
                } else {
                    console.error("Response:", res.status)
                    this.HeaderService.showError("Error al encontrar las metricas!")
                    this.LoadService.change(false)
                }
            }).catch((e: unknown) => {
                console.error("Error", e)
                this.HeaderService.showError("Error en la conectividad")
                this.LoadService.change(false)
            })
        } catch (e: unknown) {
            console.error("Error", e)
            this.LoadService.change(false)
        }
    }

    changePage(value: number) {
        try {
            this.paging = true
            this.salesView = []
            this.pages = Math.ceil(this.sales.length / this.maxitems)
            this.page = value > this.pages ? 1 : value
            this.Location.replaceState("/panel/clientes/ventas/" + this.path + "/" + this.page)
            const list = this.sales.slice(this.maxitems * (this.page - 1), this.maxitems * this.page)
            setTimeout(() => {
                this.paging = false
                this.salesView = list
            }, 100)
        } catch (e: unknown) {
            console.error("Error", e)
            this.paging = false
            this.LoadService.change(false)
        }
    }

}
