import React, { useState } from 'react'
import { SearchState, SearchResult } from '../../types/search'
import styles from './SearchInterface.module.css'

export const SearchInterface: React.FC = () => {
  const [searchState, setSearchState] = useState<SearchState>({
    query: '',
    results: [],
    isLoading: false,
    error: null,
    hasSearched: false
  })

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchState(prev => ({
      ...prev,
      query: event.target.value,
      error: null
    }))
  }

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault()
    
    if (!searchState.query.trim()) {
      setSearchState(prev => ({
        ...prev,
        error: 'Please enter something to search.'
      }))
      return
    }

    setSearchState(prev => ({
      ...prev,
      isLoading: true,
      error: null,
      hasSearched: true
    }))

    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockResults: SearchResult[] = [
        {
          id: '1',
          title: 'Bohemian Rhapsody',
          artist: 'Queen',
          album: 'A Night at the Opera',
          genre: ['Rock', 'Progressive Rock'],
          year: 1975,
          duration: 355,
          popularity: 95,
          description: 'Epic rock opera by Queen'
        },
        {
          id: '2',
          title: 'Imagine',
          artist: 'John Lennon',
          album: 'Imagine',
          genre: ['Rock', 'Pop'],
          year: 1971,
          duration: 183,
          popularity: 92,
          description: 'Iconic peace anthem'
        },
        {
          id: '3',
          title: 'Hotel California',
          artist: 'Eagles',
          album: 'Hotel California',
          genre: ['Rock', 'Soft Rock'],
          year: 1976,
          duration: 391,
          popularity: 89,
          description: 'Classic rock masterpiece'
        }
      ]

      setSearchState(prev => ({
        ...prev,
        results: mockResults,
        isLoading: false
      }))
    } catch (error) {
      setSearchState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Something went wrong. Please try again.'
      }))
    }
  }

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <div className={styles.searchInterface}>
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            value={searchState.query}
            onChange={handleInputChange}
            placeholder="Search songs by lyric, mood, or artist"
            aria-label="Search songs by lyric, mood, or artist"
            className={styles.searchInput}
            disabled={searchState.isLoading}
          />
          <button
            type="submit"
            className={styles.searchButton}
            disabled={searchState.isLoading || !searchState.query.trim()}
          >
            {searchState.isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
        <p className={styles.helperText}>Try “lofi beats”, “Adele”, or “guitar instrumental”.</p>
      </form>

      {searchState.error && (
        <div className={styles.error}>
          {searchState.error}
        </div>
      )}

      {searchState.hasSearched && (
        <div className={styles.resultsContainer} aria-live="polite" aria-atomic>
          <h2 className={styles.resultsTitle}>
            {searchState.isLoading 
              ? 'Searching…' 
              : `${searchState.results.length} matches for “${searchState.query}”`
            }
          </h2>

          {searchState.isLoading && (
            <div className={styles.loadingDots}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          {!searchState.isLoading && searchState.results.length === 0 && (
            <div className={styles.noResults}>
              <p>No results found. Try different search terms.</p>
            </div>
          )}

          {!searchState.isLoading && searchState.results.length > 0 && (
            <div className={styles.resultsList}>
              {searchState.results.map((result) => (
                <div key={result.id} className={styles.resultItem}>
                  <div className={styles.resultInfo}>
                    <h3 className={styles.resultTitle}>{result.title}</h3>
                    <p className={styles.resultArtist}>by {result.artist}</p>
                    {result.album && (
                      <p className={styles.resultAlbum}>Album: {result.album}</p>
                    )}
                    <div className={styles.resultMeta}>
                      <span className={styles.resultGenre}>
                        {result.genre.join(', ')}
                      </span>
                      {result.year && (
                        <span className={styles.resultYear}>• {result.year}</span>
                      )}
                      {result.duration && (
                        <span className={styles.resultDuration}>
                          • {formatDuration(result.duration)}
                        </span>
                      )}
                    </div>
                    {result.description && (
                      <p className={styles.resultDescription}>{result.description}</p>
                    )}
                  </div>
                  {result.popularity && (
                    <div className={styles.resultPopularity}>
                      <span className={styles.popularityScore}>{result.popularity}%</span>
                      <span className={styles.popularityLabel}>popularity</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}