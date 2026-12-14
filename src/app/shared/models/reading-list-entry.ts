export interface ReadingListEntry {
  id: string;
  bookId: string;
  title: string;
  author: string;
  coverId?: number;
  shelf: 'Want to Read' | 'Reading' | 'Finished' | 'Did Not Finish';
  rating?: number;
  note?: string;
  tags: string[];
  dateAdded: string;
}
