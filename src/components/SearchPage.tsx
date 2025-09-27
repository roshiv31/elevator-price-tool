'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ElevatorPart } from '../../supabaseClient';
import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

export default function SearchPage() {
  const [results, setResults] = useState<ElevatorPart[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setQuery(searchQuery);
    
    try {
      const response = await fetch(`/api/search?query=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      
      if (data.results) {
        setResults(data.results);
      } else {
        setResults([]);
      }
      
      // Update URL
      router.push(`/?query=${encodeURIComponent(searchQuery)}`);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDirectSearch = (searchQuery: string) => {
    handleSearch(searchQuery);
  };

  // Handle initial search from URL
  useEffect(() => {
    const urlQuery = searchParams.get('query');
    if (urlQuery && urlQuery !== query) {
      handleSearch(urlQuery);
    }
  }, [searchParams]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Search Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-light text-white mb-6">
          Elevator Parts Search
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Find the best prices for elevator and lift components from trusted suppliers worldwide
        </p>
        
        <SearchForm onSearch={handleDirectSearch} loading={loading} />
      </div>

      {/* Results Section */}
      {query && (
        <SearchResults 
          results={results} 
          isLoading={loading} 
          sourcesSearched={['Alibaba', 'AliExpress', 'eBay', 'Amazon']}
          totalCount={results.length}
          cached={false}
        />
      )}
    </div>
  );
}
