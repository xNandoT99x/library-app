import { Component, inject, signal, computed } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ReadingList as ReadingListService } from '../../services/reading-list';
import { CoverFallback } from '../../directives/cover-fallback';
import { RouterLink } from '@angular/router';
import { Confirm } from '../../directives/confirm';
import { DatePipe } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatTableModule, MatSortModule, MatButtonModule, MatIconModule, CoverFallback, RouterLink, Confirm, DatePipe],
  selector: 'app-reading-list',
  styleUrl: './reading-list.css',
  templateUrl: './reading-list.html',
})
export class ReadingList {
  readingList = inject (ReadingListService);
snackBar = inject (MatSnackBar);
  displayedColumns = [
    'cover',
    'title',
    'author',
    'shelf',
    'rating',
    'tags',
    'dateAdded',
    'actions'
  ];
  sort = signal<Sort>({
    active: '',
    direction: ''
  });
  sortedEntries = computed(() => {
    const { active, direction } = this.sort();
    const entries = this.readingList.entries();

    if (!direction) {
      return entries;
    }

    return [...entries].sort((a, b) => {
      let comparison = 0;

      switch (active) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;

        case 'shelf':
          comparison = a.shelf.localeCompare(b.shelf);
          break;

        case 'rating':
          comparison = (a.rating ?? 0) - (b.rating ?? 0);
          break;

        case 'dateAdded':
          comparison = a.dateAdded.localeCompare(b.dateAdded);
          break;
      }

      return direction === 'asc' ? comparison : -comparison;
    });
  });
  removeBook(id: string) {
    this.readingList.entries.update(entries =>
      entries.filter(book => book.id !== id)
    );
    this.snackBar.open('Book removed successfully', 'Close', {
      duration: 3000
    });
  }
}
