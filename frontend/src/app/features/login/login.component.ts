import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { LoadService } from '../../shared/services/load.service';
import { DialogForm, DialogResult } from '../../shared/models/dialog.model';
import { FormComponent } from '../../shared/ui/form/form.component';
import { LoadComponent } from '../../shared/ui/load/load.component';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgClass, FormComponent, LoadComponent]
})
export class LoginComponent implements OnInit {

    loading = true
    saving = false
    error = ""
    form: Partial<DialogForm> = {}

    constructor(
        private Router: Router,
        private AuthService: AuthService,
        private LoadService: LoadService,
    ) { }

    ngOnInit(): void {
        try {
            this.LoadService.change(true)
            this.form = {
                full: true,
                event: "login",
                groups: [
                    {
                        fields: [
                            {
                                name: "username",
                                type: "text",
                                symbol: "fas fa-user",
                                label: "Nombre de usuario",
                                required: true,
                            },
                            {
                                name: "pass",
                                type: "password",
                                symbol: "fas fa-key",
                                label: "Contraseña",
                                required: true,
                            },
                        ],
                    },
                ],
                buttons: [
                    {
                        icon: "fas fa-check-circle",
                        text: "INGRESAR",
                        type: "submit",
                        primary: true,
                        saving: true,
                    },
                ],
            }
        } catch (e) {
            console.error("Error", e)
        }
    }

    load() {
        try {
            setTimeout(() => {
                this.LoadService.change(false)
                this.loading = false
            }, 1000)
        } catch (e) {
            console.error("Error", e)
        }
    }

    login(data: DialogResult) {
        if (!data) return
        try {
            this.saving = true
            this.AuthService.logIn(data.values).then((res) => {
                setTimeout(() => {
                    if (res == "success") {
                        this.Router.navigateByUrl("panel");
                    } else if (res == "not found") {
                        this.saving = false
                        this.error = "Los datos son incorrectos"
                    } else {
                        console.error("Response:", res)
                        this.saving = false
                        this.error = "Error en la respuesta"
                    }
                }, 100)
            }).catch((e) => {
                console.error("Error", e)
                this.saving = false
                this.error = "Error la conectividad"
            })
        } catch (e) {
            console.error("Error", e)
            this.saving = false
            this.error = "Error en el inicio de sesión"
        }
    }

}
