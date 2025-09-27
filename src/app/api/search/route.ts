export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { ElevatorPartsDatabase } from '../../../lib/elevatorPartsDatabase';
import { ElevatorPart } from '../../../../supabaseClient';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const source = searchParams.get('source');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  try {
    console.log('Using ElevatorPartsDatabase for query:', query);
    
    // Create instance and search the database
    const database = new ElevatorPartsDatabase();
    const matchingParts = database.searchParts(query);
    
    if (matchingParts.length === 0) {
      return NextResponse.json({
        results: [],
        total_count: 0,
        sources_searched: [],
        message: 'No elevator parts found matching your query. Please try a different search term.'
      });
    }

    let allResults: ElevatorPart[] = [];
    const sourcesSearched: string[] = [];
    
    if (source) {
      // Get parts for specific source
      allResults = database.getPartsBySource(matchingParts, source);
      sourcesSearched.push(source);
    } else {
      // Get parts for all sources
      const sources = ['Alibaba', 'AliExpress', 'eBay', 'Amazon'];
      sources.forEach(sourceName => {
        allResults.push(...database.getPartsBySource(matchingParts, sourceName));
        sourcesSearched.push(sourceName);
      });
    }
    
    return NextResponse.json({
      results: allResults,
      total_count: allResults.length,
      sources_searched: sourcesSearched,
      cached: false,
      message: `Found ${allResults.length} elevator parts across ${sourcesSearched.length} sources`
    });

  } catch (error: unknown) {
    console.error('Search error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Search failed';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { query, source } = await request.json();
    
    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    console.log('Using ElevatorPartsDatabase for batch query:', query);
    
    // Create instance and search the database
    const database = new ElevatorPartsDatabase();
    const matchingParts = database.searchParts(query);
    
    if (matchingParts.length === 0) {
      return NextResponse.json({
        results: [],
        total_count: 0,
        sources_searched: [],
        message: 'No elevator parts found matching your query.'
      });
    }

    let allResults: ElevatorPart[] = [];
    const sourcesSearched: string[] = [];
    
    if (source) {
      allResults = database.getPartsBySource(matchingParts, source);
      sourcesSearched.push(source);
    } else {
      const sources = ['Alibaba', 'AliExpress', 'eBay', 'Amazon'];
      sources.forEach(sourceName => {
        allResults.push(...database.getPartsBySource(matchingParts, sourceName));
        sourcesSearched.push(sourceName);
      });
    }

    return NextResponse.json({
      results: allResults,
      total_count: allResults.length,
      sources_searched: sourcesSearched,
      cached: false,
      message: `Found ${allResults.length} elevator parts across ${sourcesSearched.length} sources`
    });

  } catch (error: unknown) {
    console.error('Batch search error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Batch search failed';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
