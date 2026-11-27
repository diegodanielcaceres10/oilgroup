import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { ApiResponse } from '../models/api';
import { Metric, MetricExtend } from '../models/metric';

import { lastValueFrom } from 'rxjs';
@Injectable({
    providedIn: 'root'
})
export class MetricService {

    constructor(
        private api: ApiService,
    ) { }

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
