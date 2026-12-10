import { Injectable, EventEmitter } from '@angular/core';
import { ApiService } from '../api/api.service';

import { lastValueFrom } from 'rxjs';
import { ApiResponse } from '../models/api';
import { SaleDetail, SaleDraft, SaleFilter, SaleRow } from '../models/sale';
@Injectable({
    providedIn: 'root'
})
export class SaleService {

    progress = new EventEmitter<unknown>()

    constructor(
        private api: ApiService,
    ) { }

    /**
     * getAll
     */
    public async getAll(data: { filter: SaleFilter[] }): Promise<ApiResponse<SaleRow[]>> {
        return new Promise<ApiResponse<SaleRow[]>>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<SaleRow[]>>("sale/getAll/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * find
     */
    public async find(data: { sale: { id: number } }): Promise<ApiResponse<SaleDetail>> {
        return new Promise<ApiResponse<SaleDetail>>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<SaleDetail>>("sale/find/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * create
     */
    public async create(data: { sale: SaleDraft }): Promise<ApiResponse<number>> {
        return new Promise<ApiResponse<number>>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<number>>("sale/create/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * review
     */
    public async review(data: { sale: SaleDraft }): Promise<ApiResponse> {
        return new Promise<ApiResponse>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("sale/review/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * deliver
     */
    public async deliver(data: { sale: SaleDraft }): Promise<ApiResponse> {
        return new Promise<ApiResponse>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("sale/deliver/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * billing
     */
    public async billing(data: { sale: { id: number, ticket: string } }): Promise<ApiResponse> {
        return new Promise<ApiResponse>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("sale/billing/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * ticket
     */
    public async ticket(data: { sale: SaleDraft }) {
        return this.api.download("sale/ticket/", data).subscribe({
            next: data => {
                this.progress.emit(data)
            },
            error: error => {
                this.progress.emit(error)
            }
        })
    }

    /**
     * cancel
     */
    public async cancel(data: { sale: SaleDraft }): Promise<ApiResponse> {
        return new Promise<ApiResponse>((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("sale/cancel/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }
}
