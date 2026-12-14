import {SearchDoc} from './search-doc';

export interface SearchResult {
  numFound: number;
  start: number;
  docs: SearchDoc[];
}
