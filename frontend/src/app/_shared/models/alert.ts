/** Notification shown by the header. Success alerts also keep the time they were shown. */
export interface Alert {
    time?: string
    type: 'success' | 'error'
    text: string
}
