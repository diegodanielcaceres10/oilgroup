import { Injectable, Output, EventEmitter } from '@angular/core';
import { ApiService } from '../api/api.service';
import { ApiResponse } from '../models/api';
import { ApiFilter } from '../models/filter';
import { ReportActivity, ReportPayment } from '../models/report';

import { lastValueFrom } from 'rxjs';
@Injectable({
    providedIn: 'root'
})
export class ReportService {

    @Output() progressPayments = new EventEmitter<any>()
    @Output() progressActivities = new EventEmitter<any>()

    constructor(
        private api: ApiService,
    ) { }

    /**
     * getPayments
     */
    public async getPayments(data: { filter?: ApiFilter[] }): Promise<ApiResponse<ReportPayment[]>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<ReportPayment[]>>("report/getPayments/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * getActivity
     */
    public async getActivity(data: { filter?: ApiFilter[] }): Promise<ApiResponse<ReportActivity[]>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<ReportActivity[]>>("report/getActivity/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * exportPayments
     */
    public async exportPayments(data: { filter?: ApiFilter[] }) {
        return this.api.download("report/exportPayments/", data).subscribe({
            next: data => {
                this.progressPayments.emit(data)
            },
            error: error => {
                this.progressPayments.emit(error)
            }
        })
    }

    /**
     * exportActivities
     */
    public async exportActivities(data: { filter?: ApiFilter[] }) {
        return this.api.download("report/exportActivities/", data).subscribe({
            next: data => {
                this.progressActivities.emit(data)
            },
            error: error => {
                this.progressActivities.emit(error)
            }
        })
    }
}
