import { Component, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { SlicePipe } from '@angular/common';
@Component({
  imports: [MatChipsModule, SlicePipe],
  selector: 'app-book-detail',
  styleUrl: './book-detail.css',
  templateUrl: './book-detail.html',
})
export class BookDetail {
  id = input.required<string>();

}
