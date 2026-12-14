import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'authors',
})
export class AuthorsPipe implements PipeTransform {
  transform(value: string[] | undefined): string {
    if (!value || value.length === 0) {
      return 'Unknown author';
    }

    if (value.length === 1) {
      return value[0];
    }

    if (value.length === 2) {
      return `${value[0]} and ${value[1]}`;
    }

    return `${value[0]} and ${value.length - 1} others`;
  }
}
