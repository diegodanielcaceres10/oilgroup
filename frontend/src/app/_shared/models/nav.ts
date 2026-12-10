/** Page highlighted by the navigation menu. Every caller sends both fields. */
export interface NavPage {
    page: string
    subpage: string
}

/** A link displayed inside a navigation menu group. */
export interface NavSubitem {
    name: string
    icon: string
    label: string
    link: string
    access?: string[]
}

/** A top-level entry in the navigation menu. */
export interface NavItem {
    name: string
    icon: string
    label: string
    link?: string
    subs?: NavSubitem[]
    license?: boolean
    access?: string[]
}
