import { Service, inject } from '@angular/core';
import { ApiService } from '../../core/api/api.service';
import { ApiResponse } from '../models/api.model';
import { ApiFilter } from '../../shared/models/filter.model';
import { Brand, BrandUpdate } from '../models/brand.model';

import { lastValueFrom } from 'rxjs';
@Service()
export class BrandService {

    private api = inject(ApiService)

    /**
     * getAll
     */
    public async getAll(data: { filter?: ApiFilter[] }): Promise<ApiResponse<Brand[]>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<Brand[]>>("brand/getAll/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * update
     */
    public async update(data: { brand: BrandUpdate }): Promise<ApiResponse> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("brand/update/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }
}
