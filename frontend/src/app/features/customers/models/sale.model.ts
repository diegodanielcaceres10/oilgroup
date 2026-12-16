import { Customer } from './customer.model';
import { User } from '../../../data/user/user.model';

/** Row of the sale table. */
export interface Sale {
    id: number
    user: string
    customer: number
    ticket: string
    description: string
    total: number
    document: string | null
    billing: number
    billing_date: string | null
    status: string
    datetime: string
}

/** Row returned by sale/getAll, including the customer trade name. */
export interface SaleRow extends Sale {
    fantasy_name: string
}

/** A persisted article or free-text line of a sale. */
export interface SaleItem {
    id: number
    article: number | null
    concept: string | null
    brand: string | null
    name: string | null
    measure: string | null
    price: number | null
    quantity: number | null
    units: number | null
    stock: number
    subtotal: number
    available?: number
    review?: boolean | number
    deleted?: boolean | number
    edit?: boolean
    replaces?: SaleReplace[]
}

/** Article used to replace unavailable stock during a sale review. */
export interface SaleReplace {
    id: number
    name: string
    brand: string
    stock: number
}

/** Article line sent while creating a sale. */
export interface SaleArticle extends SaleReplace {
    measure: string
    price: number
    quantity: number
    units: number
    available: number
    subtotal: number
    review?: boolean | number
    deleted?: boolean | number
    edit?: boolean
    replaces?: SaleReplace[]
}

/** Free-text line sent while creating a sale. */
export interface SaleConcept {
    concept: string
    subtotal: number
    review?: boolean | number
    deleted?: boolean | number
}

export interface SalePayment {
    status: boolean
    import: number | string
    method: string
    ticket: string
}

/** Shape used by the sale screen while a sale is being created or reviewed. */
export interface SaleDraft {
    id?: number
    user?: User
    customer: Pick<Customer, 'id' | 'fantasy_name'>
    items: SaleItem[]
    articles: SaleArticle[]
    details: SaleConcept[]
    total: number | string
    payment: SalePayment
    status: string
    billing?: boolean | number
    billing_date?: string | null
    datetime?: string
    document?: string | null
    ticket?: string
    description?: string
}

export interface SaleDetail extends Omit<Sale, 'user' | 'customer'> {
    user: User
    customer: Customer
    items: SaleItem[]
}

export interface SaleFilter {
    name: string
    value: string | number
    parent?: string
    type?: string
}
