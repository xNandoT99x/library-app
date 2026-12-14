import { Injectable, signal, effect } from '@angular/core';
import { ReadingListEntry } from '../shared/models/reading-list-entry';

@Injectable({
  providedIn: 'root'
})
export class ReadingList {
  private loadEntries(): ReadingListEntry[] {
    try {
      const stored = localStorage.getItem('reading-list');

      if (stored) {
        const entries = JSON.parse(stored);
        return Array.isArray(entries) ? entries : [];
      }

      return [];
    } catch {
      return [];
    }
  }
  entries = signal<ReadingListEntry[]>(this.loadEntries());
  constructor() {
    effect(() => {
      localStorage.setItem('reading-list', JSON.stringify(this.entries()));
    });
  }
}
