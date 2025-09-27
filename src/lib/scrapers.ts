import puppeteer from 'puppeteer';
import { ElevatorPart } from '../../supabaseClient';
import { extractBrandFromTitle, extractPartNumber } from './utils';

export interface ScraperResult {
  results: ElevatorPart[];
  source: string;
  success: boolean;
  error?: string;
}

export class ElevatorPartsScraper {
  private browser: puppeteer.Browser | null = null;

  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu'
        ],
      });
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async scrapeAlibaba(query: string): Promise<ScraperResult> {
    try {
      await this.initialize();
      const page = await this.browser!.newPage();
      
      // Set user agent to avoid detection
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      const url = `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      // Wait for products to load
      await page.waitForSelector('.list-item', { timeout: 15000 });

      const results = await page.$$eval('.list-item', (items) =>
        items.slice(0, 10).map((item) => {
          const titleElement = item.querySelector('.title');
          const priceElement = item.querySelector('.price');
          const linkElement = item.querySelector('a');
          const imageElement = item.querySelector('img');

          const title = titleElement?.textContent?.trim() || '';
          const price = priceElement?.textContent?.trim() || '';
          const link = linkElement?.href || '';
          const imageUrl = imageElement?.getAttribute('src') || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'Alibaba',
            search_query: query,
            brand: extractBrandFromTitle(title),
            part_number: extractPartNumber(title),
          };
        }).filter(item => item.title && item.price)
      );

      await page.close();
      return { results, source: 'Alibaba', success: true };
    } catch (error) {
      console.error('Alibaba scraping error:', error);
      return { results: [], source: 'Alibaba', success: false, error: error.message };
    }
  }

  async scrapeAliexpress(query: string): Promise<ScraperResult> {
    try {
      await this.initialize();
      const page = await this.browser!.newPage();
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      const url = `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      await page.waitForSelector('div[class*="search-card-item"]', { timeout: 15000 });

      const results = await page.$$eval('div[class*="search-card-item"]', (cards) =>
        cards.slice(0, 10).map((card) => {
          const title = card.querySelector('h1, h2, h3, .item-title')?.textContent?.trim() || '';
          const price = card.querySelector('.price-current, .price-line, .price')?.textContent?.trim() || '';
          const link = (card.querySelector('a') as HTMLAnchorElement)?.href || '';
          const image = card.querySelector('img')?.getAttribute('src') || '';

          return {
            title,
            price,
            link,
            image_url: image,
            source: 'AliExpress',
            search_query: query,
            brand: extractBrandFromTitle(title),
            part_number: extractPartNumber(title),
          };
        }).filter(item => item.title && item.price)
      );

      await page.close();
      return { results, source: 'AliExpress', success: true };
    } catch (error) {
      console.error('AliExpress scraping error:', error);
      return { results: [], source: 'AliExpress', success: false, error: error.message };
    }
  }

  async scrapeEbay(query: string): Promise<ScraperResult> {
    try {
      await this.initialize();
      const page = await this.browser!.newPage();
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      const url = `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      await page.waitForSelector('.s-item', { timeout: 15000 });

      const results = await page.$$eval('.s-item', (items, searchQuery) =>
        items.slice(0, 10).map((item) => {
          const titleElement = item.querySelector('.s-item__title');
          const priceElement = item.querySelector('.s-item__price');
          const linkElement = item.querySelector('.s-item__link');
          const imageElement = item.querySelector('.s-item__image-img');

          const title = titleElement?.textContent?.trim() || '';
          const price = priceElement?.textContent?.trim() || '';
          const link = linkElement?.getAttribute('href') || '';
          const imageUrl = imageElement?.getAttribute('src') || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'eBay',
            search_query: searchQuery,
            brand: extractBrandFromTitle(title),
            part_number: extractPartNumber(title),
          };
        }).filter(item => item.title && item.price)
      , query);

      await page.close();
      return { results, source: 'eBay', success: true };
    } catch (error) {
      console.error('eBay scraping error:', error);
      return { results: [], source: 'eBay', success: false, error: error.message };
    }
  }

  async scrapeAmazon(query: string): Promise<ScraperResult> {
    try {
      await this.initialize();
      const page = await this.browser!.newPage();
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      const url = `https://www.amazon.com/s?k=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 15000 });

      const results = await page.$$eval('[data-component-type="s-search-result"]', (items) =>
        items.slice(0, 10).map((item) => {
          const titleElement = item.querySelector('h2 a span');
          const priceElement = item.querySelector('.a-price-whole');
          const linkElement = item.querySelector('h2 a');
          const imageElement = item.querySelector('img');

          const title = titleElement?.textContent?.trim() || '';
          const price = priceElement?.textContent?.trim() ? `$${priceElement.textContent.trim()}` : '';
          const link = linkElement?.getAttribute('href') ? `https://www.amazon.com${linkElement.getAttribute('href')}` : '';
          const imageUrl = imageElement?.getAttribute('src') || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'Amazon',
            search_query: query,
            brand: extractBrandFromTitle(title),
            part_number: extractPartNumber(title),
          };
        }).filter(item => item.title && item.price)
      );

      await page.close();
      return { results, source: 'Amazon', success: true };
    } catch (error) {
      console.error('Amazon scraping error:', error);
      return { results: [], source: 'Amazon', success: false, error: error.message };
    }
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
} 