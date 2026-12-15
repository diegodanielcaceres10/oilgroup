import { Service, inject } from '@angular/core';
import { ApiService } from '../../core/api/api.service';
import { ApiResponse } from '../models/api.model';
import { ApiFilter } from '../../shared/models/filter.model';
import { Category, CategoryUpdate } from '../models/category.model';

import { lastValueFrom } from 'rxjs';
@Service()
export class CategoryService {

    private api = inject(ApiService)

    /**
     * getAll
     */
    public async getAll(data: { filter?: ApiFilter[] }): Promise<ApiResponse<Category[]>> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse<Category[]>>("category/getAll/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }

    /**
     * update
     */
    public async update(data: { category: CategoryUpdate }): Promise<ApiResponse> {
        return new Promise((resolve, reject) => {
            lastValueFrom(this.api.post<ApiResponse>("category/update/", data)).then((data) => {
                resolve(data)
            }).catch((error) => {
                reject(error)
            })
        })
    }
}
