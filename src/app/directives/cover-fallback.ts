import {computed, Directive, input, signal} from '@angular/core';

@Directive({
  selector: 'img[appCoverFallback]',
  host:{
    '[src]': 'coverUrl()',
    'loading': 'lazy',
    '(error)': 'onError()'
  }
})
export class CoverFallback {
  coverId = input<number>(undefined, { alias: 'appCoverFallback'});
  failedCoverId = signal<number | undefined>(undefined);
  onError(){
    this.failedCoverId.set(this.coverId());
  }
  coverUrl = computed(() => {
    const id = this.coverId();

    if (id && id > 0 && id !== this.failedCoverId()) {
      return `https://covers.openlibrary.org/b/id/${id}-M.jpg`;

    }
    return 'no-cover.png'
  });

}
