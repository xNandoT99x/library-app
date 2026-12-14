import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { DecimalPipe } from '@angular/common';
import { CoverFallback } from '../../directives/cover-fallback';
import { AuthorsPipe } from '../../pipes/authors-pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  imports: [MatCardModule, DecimalPipe, CoverFallback, AuthorsPipe, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatPaginatorModule],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {

}
