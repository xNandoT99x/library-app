import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-reading-list-form',
  styleUrl: './reading-list-form.css',
  templateUrl: './reading-list-form.html',
})
export class ReadingListForm {
  bookId = input<string>();
  id = input <string>();

}
