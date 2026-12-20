import { Pipe, PipeTransform } from '@angular/core';
import { getValueProperty } from './value-property.pipe';

@Pipe({ name: 'fileName' })
export class FileNamePipe implements PipeTransform {
    transform(value: unknown): string | undefined {
        const name = getValueProperty(value, "name")
        return typeof name == "string" ? name : undefined
    }
}
