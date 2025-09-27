import { supabase, ElevatorPart, SearchResult } from '../../supabaseClient';

export class DatabaseService {
  async saveSearchResults(parts: ElevatorPart[]): Promise<void> {
    if (parts.length === 0) return;

    try {
      const { error } = await supabase
        .from('elevator_parts')
        .insert(parts);

      if (error) {
        console.error('Error saving search results:', error);
        throw error;
      }
    } catch (error) {
      console.error('Database save error:', error);
      throw error;
    }
  }

  async getSearchHistory(query: string): Promise<ElevatorPart[]> {
    try {
      const { data, error } = await supabase
        .from('elevator_parts')
        .select('*')
        .ilike('search_query', `%${query}%`)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error fetching search history:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Database fetch error:', error);
      return [];
    }
  }

  async searchParts(query: string): Promise<SearchResult> {
    try {
      const { data, error } = await supabase
        .from('elevator_parts')
        .select('*')
        .or(`title.ilike.%${query}%,part_number.ilike.%${query}%,brand.ilike.%${query}%`)
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) {
        console.error('Error searching parts:', error);
        throw error;
      }

      const sources = [...new Set((data || []).map(part => part.source))];

      return {
        results: data || [],
        total_count: data?.length || 0,
        sources_searched: sources
      };
    } catch (error) {
      console.error('Database search error:', error);
      return {
        results: [],
        total_count: 0,
        sources_searched: []
      };
    }
  }

  async getPopularSearches(): Promise<string[]> {
    try {
      const { data, error } = await supabase
        .from('elevator_parts')
        .select('search_query')
        .not('search_query', 'is', null);

      if (error) {
        console.error('Error fetching popular searches:', error);
        return [];
      }

      // Count occurrences and return top 10
      const queryCounts = (data || []).reduce((acc: { [key: string]: number }, item) => {
        acc[item.search_query] = (acc[item.search_query] || 0) + 1;
        return acc;
      }, {});

      return Object.entries(queryCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10)
        .map(([query]) => query);
    } catch (error) {
      console.error('Error getting popular searches:', error);
      return [];
    }
  }

  async getPartsByBrand(brand: string): Promise<ElevatorPart[]> {
    try {
      const { data, error } = await supabase
        .from('elevator_parts')
        .select('*')
        .ilike('brand', `%${brand}%`)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error fetching parts by brand:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Database brand search error:', error);
      return [];
    }
  }

  async getPartsBySource(source: string): Promise<ElevatorPart[]> {
    try {
      const { data, error } = await supabase
        .from('elevator_parts')
        .select('*')
        .eq('source', source)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error fetching parts by source:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Database source search error:', error);
      return [];
    }
  }
} 