import { NextResponse } from 'next/server';
import { RealisticElevatorPartsScraper } from '../../../lib/realisticScraper';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query') || 'wire rope';
    
    console.log('Testing scraper with query:', query);
    
    const scraper = new RealisticElevatorPartsScraper();
    const results = await scraper.scrapeAllSources(query);
    
    console.log('Scraper results:', results);
    
    return NextResponse.json({
      success: true,
      query,
      results,
      total_results: results.reduce((sum, r) => sum + r.results.length, 0)
    });
  } catch (error: any) {
    console.error('Test API error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Unknown error'
    }, { status: 500 });
  }
} 