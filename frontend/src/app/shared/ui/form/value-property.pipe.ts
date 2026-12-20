import { Pipe, PipeTransform } from '@angular/core';

export function getValueProperty(value: unknown, name: string | undefined): unknown {
    if (!value || typeof value != "object" || !name) return undefined
    return (value as Record<string, unknown>)[name]
}

@Pipe({ name: 'valueProperty' })
export class ValuePropertyPipe implements PipeTransform {
    transform(value: unknown, name: string | undefined): unknown {
        return getValueProperty(value, name)
    }
}
