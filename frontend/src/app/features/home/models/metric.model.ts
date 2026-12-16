/** Total of an item: a month, an article, a brand or a category. */
export interface MetricTotal {
    item: string
    total: number
}

/** Total grouped by a type, such as a document type or a payment method. */
export interface MetricTypeTotal {
    type: string
    total: number
}

/** Account of a customer or a provider: what was bought and what was paid. */
export interface MetricAccount {
    item: string
    total: number
    payment: number
}

/** Response of metric/getAll. */
export interface Metric {
    sales: MetricTotal[]
    payments: MetricTotal[]
    documents: MetricTypeTotal[]
    methods: MetricTypeTotal[]
}

/** Response of metric/getAllExtend: the counters and rankings shown on the home page. */
export interface MetricExtend {
    pending: number
    ready: number
    billing: number
    prices: number
    stock: number
    articles: MetricTotal[]
    brands: MetricTotal[]
    categories: MetricTotal[]
    customers: MetricAccount[]
    providers: MetricAccount[]
}
