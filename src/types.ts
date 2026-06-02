// Interface for images and download links which share the same structure
export interface QualityItem {
  quality: string;
  url: string;
}

export interface Album {
  id: string;
  name: string;
  url?: string;
}

// Based on standard JioSaavn API structure for artists
export interface Artist {
  id?: string;
  name: string;
  role?: string;
  type?: string;
  url?: string;
  image?: QualityItem[];
}

export interface Artists {
  primary?: Artist[] | any[];
  featured?: Artist[] | any[];
  all?: Artist[] | any[];
}

export interface SongResult {
  id: string;
  name: string;
  type?: string; // e.g., "song"
  album?: Album;
  artists?: Artists;
  copyright?: string;
  downloadUrl?: QualityItem[];
  duration?: number; // In seconds
  explicitContent?: boolean;
  hasLyrics?: boolean;
  image?: QualityItem[];
  label?: string;
  language?: string;
  lyricsId?: string | null;
  playCount?: number;
  releaseDate?: string | null;
  url?: string;
  year?: string;
}

export interface JioSaavnData {
  results: SongResult[];
  start?: number;
  total?: number;
}

export interface JioSaavnResponse {
  success: boolean;
  data: JioSaavnData;
}

// additional types for search results and UI components can be added here as needed

export type ResultProps = {
  name: string;
  imageUrl: string;
  audioUrl: string;
  album: string;
  author: string;
  year: string;
};