import { useState } from 'react';
import { searchArtist } from '../services/apiClient';

export function useSearchViewModel() {
  const [results, setResults] = useState(null);
  const [error, setError] = useState<string | null>(null);

  async function performSearch(artist: string, country?: string) {
    setError(null);
    setResults(null);
    const res  = await searchArtist(artist, country);
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Unknown error occurred");
      return;
    }

    setResults(data);
  }
  return { results, error, performSearch };
}
