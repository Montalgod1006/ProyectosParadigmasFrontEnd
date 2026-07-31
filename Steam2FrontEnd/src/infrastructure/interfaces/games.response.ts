
export interface GamesResponse {
    id:          string;
    name:        string;
    genre:       string;
    price:       number;
    description: string;
    imageUrl:    string;
}

export interface PagedGamesResponse {
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  items: GamesResponse[]; 
}