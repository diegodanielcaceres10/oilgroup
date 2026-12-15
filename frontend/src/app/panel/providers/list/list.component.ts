import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProviderService } from '../../../_shared/service/provider.service';
import { NavService } from '../../../shared/services/nav.service';
import { HeaderService } from '../../../shared/services/header.service';
import { LoadService } from '../../../shared/services/load.service';
import { Location, CurrencyPipe, NgClass } from '@angular/common';

import { Dialog, DialogResult } from '../../../shared/models/dialog.model';
import { Filter } from '../../../shared/models/filter.model';
import { ProviderRow } from '../../../_shared/models/provider.model';
import { DialogModalComponent } from '../../../shared/ui/dialog-modal/dialog-modal.component';
@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [CurrencyPipe, NgClass, RouterLink, DialogModalComponent]
})
export class ListComponent implements OnInit {

    paging = false
    providers: ProviderRow[] = []
    providersFiltered: ProviderRow[] = []
    providersView: ProviderRow[] = []
    page = 1
    pages = 1
    maxitems = 20
    conditions: string[] = ["IVA Responsable Inscripto", "IVA Responsable no Inscripto", "IVA no Responsable", "IVA Sujeto Exento", "Consumidor Final", "Responsable Monotributo", "Otro"]
    filters: Filter[] = []
    dialogs: Dialog[] = []

    constructor(
        private ActivatedRoute: ActivatedRoute,
        private ProviderService: ProviderService,
        private NavService: NavService,
        private HeaderService: HeaderService,
        private LoadService: LoadService,
        private Location: Location,
    ) { }

    ngOnInit(): void {
        try {
            this.LoadService.change(true)
            setTimeout(() => {
                this.NavService.page({ page: "provider", subpage: "providers" })
            }, 0)
            this.page = parseInt(this.ActivatedRoute.snapshot.params["page"])
            const params = this.ActivatedRoute.snapshot.queryParams
            this.filters = [
                {
                    name: "fantasy_name",
                    type: "text",
                    label: "Nombre de Fantasía",
                    value: params["nombredefantasía"] || "",
                },
                {
                    name: "name",
                    type: "text",
                    label: "Nombre",
                    value: params["nombre"] || "",
                },
                {
                    name: "tax_condition",
                    type: "select",
                    options: this.conditions,
                    label: "Condición",
                    value: params["condición"] || "",
                },
                {
                    name: "phone",
                    type: "text",
                    label: "Teléfono",
                    value: params["teléfono"] || "",
                },
                {
                    name: "email",
                    type: "text",
                    label: "Correo electrónico ",
                    value: params["correoelectrónico"] || "",
                },
                {
                    name: "status",
                    id: "active",
                    type: "select",
                    options: [
                        {
                            id: 1,
                            status: "Activo",
                        },
                        {
                            id: 0,
                            status: "Inactivo",
                        },
                    ],
                    nameValue: "id",
                    nameLabel: "status",
                    label: "Estado",
                    value: { status: params["estado"] == "Activo" ? "Activo" : params["estado"] == "Inactivo" ? "Inactivo" : "", id: params["estado"] == "Activo" ? "1" : params["estado"] == "Inactivo" ? "0" : "" },
                },
            ]
            this.getAll(this.page)
        } catch (e) {
            console.error("Error", e)
            this.LoadService.change(false)
        }
    }

    getAll(page: number) {
        try {
            this.paging = true
            this.providersFiltered = []
            this.providersView = []
            this.page = page
            this.ProviderService.getAll({ filter: this.filters }).then((res) => {
                if (res.status == "success") {
                    this.providers = res.data
                    this.providersFiltered = res.data
                    this.pages = Math.ceil(this.providersFiltered.length / this.maxitems)
                    this.changePage(this.page)
                } else {
                    console.error("Response:", res.status)
                    this.HeaderService.showError("Error al encontrar los clientes!")
                    this.paging = false
                    this.LoadService.change(false)
                }
            }).catch((e) => {
                console.error("Error", e)
                this.HeaderService.showError("Error en la conectividad")
                this.paging = false
                this.LoadService.change(false)
            })
        } catch (e) {
            console.error("Error", e)
            this.paging = false
            this.LoadService.change(false)
        }
    }

    changePage(value: number) {
        try {
            this.paging = true
            this.providersView = []
            this.page = value > this.pages ? 1 : value
            let params = ""
            for (const filter of this.filters) {
                if (filter.type != "hidden" && filter.id && filter.value && filter.value[filter.nameLabel] && filter.value[filter.nameLabel] != "") {
                    params += params == "" ? "?" + filter.label.replace(/ /gi, "").toLowerCase() + "=" + filter.value[filter.nameLabel] : "&" + filter.label.replace(/ /gi, "").toLowerCase() + "=" + filter.value[filter.nameLabel];
                } else if (filter.type != "hidden" && !filter.id && filter.value && filter.value != "") {
                    params += params == "" ? "?" + filter.label.replace(/ /gi, "").toLowerCase() + "=" + filter.value : "&" + filter.label.replace(/ /gi, "").toLowerCase() + "=" + filter.value;
                }
            }
            this.Location.replaceState("/panel/proveedores/" + this.page + params)
            const list = this.providersFiltered.slice(this.maxitems * (this.page - 1), this.maxitems * this.page)
            setTimeout(() => {
                this.paging = false
                this.LoadService.change(false)
                this.providersView = list
            }, 100)
        } catch (e) {
            console.error("Error", e)
            this.paging = false
            this.LoadService.change(false)
        }
    }

    // Define dialogs
    filterDialogForm() {
        try {
            this.dialogs.push({
                type: "form",
                title: "Buscar clientes",
                form: {
                    full: true,
                    event: "getAll",
                    groups: [
                        {
                            fields: this.filters,
                        },
                    ],
                    buttons: [
                        {
                            icon: "fas fa-search",
                            text: "Buscar",
                            type: "submit",
                        },
                    ],
                },
            })
        } catch (e) {
            console.error("Error", e)
        }

    }

    activeProviderDialogConfirm(data: ProviderRow) {
        try {
            this.dialogs.push({
                type: "confirm",
                title: "Editar proveedor",
                message: "¿Estas seguro de continuar?",
                values: data,
                event: "activeProvider",
            })
        } catch (e) {
            console.error("Error", e)
        }
    }

    // Define response dialog events
    responseDialog(data: DialogResult) {
        try {
            if (data) {
                if (data.event == "getAll") {
                    this.filters.map((i) => {
                        if (i.type == "select" && i.id) {
                            i.value = {}
                            i.value[i.nameValue] = data.values[i.id]
                            i.value[i.nameLabel] = data.values[i.name]
                        } else {
                            i.value = data.values[i.name] || ""
                        }
                    })
                    this.getAll(1)
                    this.dialogs.pop()
                } else if (data.event == "activeProvider") {
                    this.activeProvider(data.values)
                }
            } else {
                this.dialogs.pop()
            }
        } catch (e) {
            console.error("Error", e)
        }
    }

    activeProvider(data: ProviderRow) {
        try {
            this.ProviderService.active({ provider: data }).then((res) => {
                if (res.status == "success") {
                    setTimeout(() => {
                        this.getAll(1)
                        this.HeaderService.showSuccess("Proveedor actualizado con exito")
                        this.dialogs = []
                    }, 100)
                } else {
                    console.error("Response:", res.status)
                    this.HeaderService.showError("Error al proveedor el articulo!")
                    this.dialogs.pop()
                }
            }).catch((e) => {
                console.error("Error", e)
                this.HeaderService.showError("Error en la conectividad")
                this.dialogs.pop()
            })
        } catch (e) {
            console.error("Error", e)
        }
    }

}
