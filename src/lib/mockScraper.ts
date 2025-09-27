import { ElevatorPart } from '../../supabaseClient';
import { extractBrandFromTitle, extractPartNumber } from './utils';

export interface ScraperResult {
  results: ElevatorPart[];
  source: string;
  success: boolean;
  error?: string;
}

export class MockElevatorPartsScraper {
  private generateMockData(query: string, source: string): ElevatorPart[] {
    const mockParts = [
      {
        title: `${query} - High Quality Industrial Grade`,
        price: '$125.99',
        link: `https://${source.toLowerCase()}.com/product/${query.replace(/\s+/g, '-')}-1`,
        image_url: 'https://via.placeholder.com/300x200?text=Elevator+Part',
        source,
        search_query: query,
      },
      {
        title: `Professional ${query} for Commercial Use`,
        price: '$89.50',
        link: `https://${source.toLowerCase()}.com/product/${query.replace(/\s+/g, '-')}-2`,
        image_url: 'https://via.placeholder.com/300x200?text=Commercial+Part',
        source,
        search_query: query,
      },
      {
        title: `${query} - Premium Brand Replacement`,
        price: '$199.99',
        link: `https://${source.toLowerCase()}.com/product/${query.replace(/\s+/g, '-')}-3`,
        image_url: 'https://via.placeholder.com/300x200?text=Premium+Part',
        source,
        search_query: query,
      },
      {
        title: `Heavy Duty ${query} - Industrial Standard`,
        price: '$75.25',
        link: `https://${source.toLowerCase()}.com/product/${query.replace(/\s+/g, '-')}-4`,
        image_url: 'https://via.placeholder.com/300x200?text=Heavy+Duty',
        source,
        search_query: query,
      },
      {
        title: `${query} - OEM Compatible Part`,
        price: '$145.00',
        link: `https://${source.toLowerCase()}.com/product/${query.replace(/\s+/g, '-')}-5`,
        image_url: 'https://via.placeholder.com/300x200?text=OEM+Part',
        source,
        search_query: query,
      },
    ];

    // Add brand and part number extraction
    return mockParts.map(part => ({
      ...part,
      brand: extractBrandFromTitle(part.title),
      part_number: extractPartNumber(part.title),
    }));
  }

  async scrapeAlibaba(query: string): Promise<ScraperResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const results = this.generateMockData(query, 'Alibaba');
    return { results, source: 'Alibaba', success: true };
  }

  async scrapeAliexpress(query: string): Promise<ScraperResult> {
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1500));
    
    const results = this.generateMockData(query, 'AliExpress');
    return { results, source: 'AliExpress', success: true };
  }

  async scrapeEbay(query: string): Promise<ScraperResult> {
    await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 1800));
    
    const results = this.generateMockData(query, 'eBay');
    return { results, source: 'eBay', success: true };
  }

  async scrapeAmazon(query: string): Promise<ScraperResult> {
    await new Promise(resolve => setTimeout(resolve, 900 + Math.random() * 1600));
    
    const results = this.generateMockData(query, 'Amazon');
    return { results, source: 'Amazon', success: true };
  }

  async scrapeAllSources(query: string): Promise<ScraperResult[]> {
    const sources = [
      () => this.scrapeAlibaba(query),
      () => this.scrapeAliexpress(query),
      () => this.scrapeEbay(query),
      () => this.scrapeAmazon(query),
    ];

    const results = await Promise.allSettled(sources.map(source => source()));
    
    return results.map((result, index) => {
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        const sourceNames = ['Alibaba', 'AliExpress', 'eBay', 'Amazon'];
        return {
          results: [],
          source: sourceNames[index],
          success: false,
          error: result.reason?.message || 'Unknown error'
        };
      }
    });
  }

  async close(): Promise<void> {
    // No cleanup needed for mock scraper
  }
} 