/** Row of report/getPayments: a payment made by a customer or to a provider. */
export interface ReportPayment {
    id: number
    datetime: string
    provider: number | null
    customer: number | null
    fantasy_name: string | null
    import: number
    status: string
}

/** Row of report/getActivity: a sale or a purchase. */
export interface ReportActivity {
    id: number
    datetime: string
    provider: number | null
    customer: number | null
    fantasy_name: string | null
    total: number
    billing: number | null
    billing_date: string | null
    status: string
}
