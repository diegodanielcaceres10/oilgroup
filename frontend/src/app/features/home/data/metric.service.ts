import { Service, inject } from '@angular/core';
import { ApiService } from '../../../core/api/api.service';
import { ApiResponse } from '../../../core/api/api.model';
import { Metric, MetricExtend } from '../models/metric.model';

import { lastValueFrom } from 'rxjs';
@Service()
export class MetricService {

    private api = inject(ApiService)

    /**
     * getAll
     */
    public async getAll(data: { user?: string }): Promise<ApiResponse<Metric>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<Metric>>("metric/getAll/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * getAllExtend
     */
    public async getAllExtend(): Promise<ApiResponse<MetricExtend>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<MetricExtend>>("metric/getAllExtend/")).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }
}
