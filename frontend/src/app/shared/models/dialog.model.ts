/** Field rendered by the form dialog. Filters are also rendered as form fields. */
export interface FormField {
    name: string
    type: string
    label?: string | null
    value?: unknown
    required?: boolean
    disabled?: boolean
    creatable?: boolean
    autocomplete?: boolean
    max?: string | number
    min?: string | number
    symbol?: string
    text?: string
    id?: string
    options?: unknown[]
    optionsView?: unknown[]
    nameValue?: string
    nameLabel?: string
    namesLabel?: string[]
    show?: boolean
    error?: 'FORMAT' | 'SIZE'
    radios?: FormRadio[]
    rules?: FormRule[]
}

/** Option rendered by a radio form field. */
export interface FormRadio {
    text: string
    value: unknown
}

export interface DialogButton {
    icon: string
    text: string
    type: string
    primary?: boolean
    saving?: boolean
}

export interface DialogGroup {
    fields: FormField[]
    section?: string
}

/** Rule of a form: when field `name` has one of `values`, the `names` fields become required (`type` is the kind of requirement). */
export interface FormRule {
    name: string
    values: unknown[]
    type: 'required' | 'disabled' | 'enabled' | 'text' | 'date'
    names: string[]
}

/** Result emitted by the reusable form component. */
export type FormSubmit =
    | { values: Record<string, unknown> | null; event: string }
    | false

export interface DialogForm {
    full: boolean
    title?: string
    event: string
    groups: DialogGroup[]
    buttons: DialogButton[]
    rules?: FormRule[]
}

/** Text shown in a column of a list dialog: the values of the row fields in `names`, joined by `divisor`. */
export interface DialogListValue {
    style?: string
    names?: string[]
    divisor?: string
    bold?: boolean
    span?: string
}

export interface DialogListColumn {
    type: string
    values: DialogListValue[]
}

/** Rows (`data`) shown by a list dialog and how each column renders them. */
export interface DialogList {
    data: object[]
    columns: DialogListColumn[]
}

export interface Dialog {
    type: 'confirm' | 'form' | 'list'
    title: string
    message?: string
    event?: string
    values?: any
    span?: string
    list?: DialogList
    form?: DialogForm
}

/** Event emitted by the dialog modal back to the page that opened it. */
export interface DialogResponse {
    event: string
    values: any
    item?: unknown
}

/** A dialog either returns its event payload or is dismissed by the user. */
export type DialogResult = DialogResponse | false
