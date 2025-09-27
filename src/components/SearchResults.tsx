'use client';

import { useState } from 'react';
import PartCard from './PartCard';
import { ElevatorPart } from '../../supabaseClient';

interface SearchResultsProps {
  results: ElevatorPart[];
  isLoading: boolean;
  sourcesSearched: string[];
  totalCount: number;
  cached: boolean;
}

export default function SearchResults({ 
  results, 
  isLoading, 
  sourcesSearched, 
  totalCount, 
  cached 
}: SearchResultsProps) {
  const [sortBy, setSortBy] = useState<'price' | 'title' | 'source' | 'date'>('date');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [filterBrand, setFilterBrand] = useState<string>('all');
  const [filterType, setFilterType] = useState<'all' | 'oem' | 'branded'>('all');

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center py-20">
          <div className="relative">
            {/* Loading Animation */}
            <div className="w-20 h-20 border-4 border-orange-custom/30 border-t-orange-custom rounded-full animate-spin mx-auto mb-8"></div>
            
            {/* Loading Text */}
            <h3 className="text-2xl font-semibold text-white mb-4">Searching Global Platforms</h3>
            <p className="text-orange-custom text-lg mb-3">Discovering elevator parts...</p>
            <p className="text-gray-400">
              Searching across {sourcesSearched.length} platforms
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (results.length === 0 && !isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-white mb-4">No Results Found</h3>
          <p className="text-gray-400 text-lg mb-10">
            Try adjusting your search terms or browse our popular categories
          </p>
          
          {/* Popular Categories */}
          <div className="flex flex-wrap justify-center gap-4">
            {['Wire Ropes', 'Traction Motors', 'Brake Systems', 'Safety Governors'].map((category) => (
              <button
                key={category}
                className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors duration-200 font-medium"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Filter and sort results
  const filteredResults = results.filter(result => {
    if (filterSource !== 'all' && result.source.toLowerCase() !== filterSource.toLowerCase()) return false;
    if (filterBrand !== 'all' && result.brand && result.brand.toLowerCase() !== filterBrand.toLowerCase()) return false;
    
    // Filter by OEM/Branded type
    if (filterType !== 'all') {
      const isOEM = result.specifications?.isOEM || false;
      const isBranded = result.specifications?.isBranded || false;
      
      if (filterType === 'oem' && !isOEM) return false;
      if (filterType === 'branded' && !isBranded) return false;
    }
    
    return true;
  });

  // Sort results
  filteredResults.sort((a, b) => {
    switch (sortBy) {
      case 'price':
        const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ''));
        const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ''));
        return priceA - priceB;
      case 'title':
        return a.title.localeCompare(b.title);
      case 'source':
        return a.source.localeCompare(b.source);
      case 'date':
        return new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime();
      default:
        return 0;
    }
  });

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Search Summary */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-semibold text-white">
          Found {filteredResults.length} results
          {totalCount > filteredResults.length && ` (out of ${totalCount})`}
        </h2>
        <div className="hidden md:block text-xs text-gray-400">Prices as of June 2025 • Updated quarterly</div>
        <div className="flex items-center space-x-4">
          <label className="text-gray-300 text-base font-medium">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'price' | 'title' | 'source' | 'date')}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-base focus:outline-none focus:ring-2 focus:ring-orange-custom focus:border-orange-custom"
          >
            <option value="price">Price (Low to High)</option>
            <option value="title">Name (A-Z)</option>
            <option value="source">Source</option>
            <option value="date">Newest</option>
          </select>
          
          <label className="text-gray-300 text-base font-medium">Type:</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as 'all' | 'oem' | 'branded')}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-base focus:outline-none focus:ring-2 focus:ring-orange-custom focus:border-orange-custom"
          >
            <option value="all">All Types</option>
            <option value="oem">OEM Only</option>
            <option value="branded">Branded Only</option>
          </select>
          
          <label className="text-gray-300 text-base font-medium">Source:</label>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-base focus:outline-none focus:ring-2 focus:ring-orange-custom focus:border-orange-custom"
          >
            <option value="all">All Sources</option>
            {sourcesSearched.map(source => (
              <option key={source} value={source}>{source}</option>
            ))}
          </select>
          
          <label className="text-gray-300 text-base font-medium">Brand:</label>
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-base focus:outline-none focus:ring-2 focus:ring-orange-custom focus:border-orange-custom"
          >
            <option value="all">All Brands</option>
            {Array.from(new Set(results.map(r => r.brand).filter(Boolean) as string[]))
              .sort()
              .map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
          </select>
        </div>
      </div>
      <div className="md:hidden text-xs text-gray-400 mb-6">Prices as of June 2025 • Updated quarterly</div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredResults.map((part) => (
          <PartCard key={part.id} part={part} />
        ))}
      </div>

      {cached && (
        <p className="text-gray-500 text-sm mt-8 text-center">
          Results are from cached data. Live data may vary.
        </p>
      )}
    </div>
  );
} 