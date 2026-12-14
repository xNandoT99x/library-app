import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'description',
})
export class DescriptionPipe implements PipeTransform {
  transform(
    value: string | {value: string } | undefined,
    maxLength?: number
  ): string {
    if(!value){
      return 'No description available';
    }
    const text = typeof value ==='string' ? value : value.value;
    if (maxLength !== undefined && text.length > maxLength){
      const shortened = text.substring (0, maxLength);
      const lastSpace = shortened.lastIndexOf (' ');

      return shortened.substring(0, lastSpace > 0 ? lastSpace : maxLength) + '...';

    }
    return text;
  }
}
