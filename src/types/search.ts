export interface SearchQuery {
  query: string;
  filters?: {
    genre?: string[];
    artist?: string;
    year?: {
      min?: number;
      max?: number;
    };
    duration?: {
      min?: number;
      max?: number;
    };
  };
}

export interface SearchResult {
  id: string;
  title: string;
  artist: string;
  album?: string;
  genre: string[];
  year?: number;
  duration?: number; // in seconds
  previewUrl?: string;
  coverArt?: string;
  popularity?: number;
  description?: string;
}

export interface SearchState {
  query: string;
  results: SearchResult[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
}

export interface SearchFilters {
  genre: string[];
  artist: string;
  yearRange: {
    min: number;
    max: number;
  };
  durationRange: {
    min: number;
    max: number;
  };
}