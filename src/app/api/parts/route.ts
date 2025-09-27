import { NextResponse } from 'next/server';
import { DatabaseService } from '../../../lib/database';

export async function GET(req: Request) {
  const dbService = new DatabaseService();

  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');
    const query = searchParams.get('query')?.trim();
    const brand = searchParams.get('brand')?.trim();
    const source = searchParams.get('source')?.trim();

    switch (action) {
      case 'popular':
        const popularSearches = await dbService.getPopularSearches();
        return NextResponse.json({ popular_searches: popularSearches });

      case 'search':
        if (!query) {
          return NextResponse.json(
            { error: 'Query parameter required for search action' },
            { status: 400 }
          );
        }
        const searchResults = await dbService.searchParts(query);
        return NextResponse.json(searchResults);

      case 'brand':
        if (!brand) {
          return NextResponse.json(
            { error: 'Brand parameter required for brand action' },
            { status: 400 }
          );
        }
        const brandResults = await dbService.getPartsByBrand(brand);
        return NextResponse.json({ results: brandResults, brand });

      case 'source':
        if (!source) {
          return NextResponse.json(
            { error: 'Source parameter required for source action' },
            { status: 400 }
          );
        }
        const sourceResults = await dbService.getPartsBySource(source);
        return NextResponse.json({ results: sourceResults, source });

      case 'history':
        if (!query) {
          return NextResponse.json(
            { error: 'Query parameter required for history action' },
            { status: 400 }
          );
        }
        const historyResults = await dbService.getSearchHistory(query);
        return NextResponse.json({ results: historyResults, query });

      default:
        return NextResponse.json(
          { error: 'Invalid action specified' },
          { status: 400 }
        );
    }
  } catch (error: any) {
    console.error('Parts API error:', error);
    return NextResponse.json(
      { error: error.message || 'Unknown error occurred' },
      { status: 500 }
    );
  }
} 