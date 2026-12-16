import { Service, inject } from '@angular/core';
import { ApiService } from '../../../core/api/api.service';
import { ApiResponse } from '../../../core/api/api.model';
import { ProviderPaymentDetail, ProviderPaymentWrite } from '../models/provider-payment.model';

import { lastValueFrom } from 'rxjs';
@Service()
export class ProviderPaymentService {

    private api = inject(ApiService)

    /**
     * find
     */
    public async find(data: { payment: { id: number } }): Promise<ApiResponse<ProviderPaymentDetail>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<ProviderPaymentDetail>>("provider_payment/find/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * create
     */
    public async create(data: { payment: ProviderPaymentWrite }): Promise<ApiResponse<number>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<number>>("provider_payment/create/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * cancel
     */
    public async cancel(data: { payment: { id: number } }): Promise<ApiResponse> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("provider_payment/cancel/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }
}
