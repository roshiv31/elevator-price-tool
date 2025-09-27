import puppeteer from 'puppeteer';
import { ElevatorPart } from '../../supabaseClient';
import { extractBrandFromTitle, extractPartNumber } from './utils';

export interface ScraperResult {
  results: ElevatorPart[];
  source: string;
  success: boolean;
  error?: string;
}

export class ElevatorPartsScraperV2 {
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
          '--disable-gpu',
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor'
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
      
      // Set user agent and viewport
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
      await page.setViewport({ width: 1920, height: 1080 });
      
      const url = `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

      // Wait for any product container to load
      await page.waitForSelector('[class*="product"], [class*="item"], [class*="card"]', { timeout: 10000 });

      const results = await page.$$eval('[class*="product"], [class*="item"], [class*="card"]', (items, searchQuery) => {
        return items.slice(0, 10).map((item) => {
          // Try multiple selectors for title
          const titleSelectors = ['h1', 'h2', 'h3', '[class*="title"]', '[class*="name"]', 'a'];
          let title = '';
          for (const selector of titleSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim()) {
              title = element.textContent.trim();
              break;
            }
          }

          // Try multiple selectors for price
          const priceSelectors = ['[class*="price"]', '[class*="cost"]', 'span'];
          let price = '';
          for (const selector of priceSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim() && /\$|\d/.test(element.textContent)) {
              price = element.textContent.trim();
              break;
            }
          }

          // Try to get link
          const linkElement = item.querySelector('a');
          const link = linkElement?.href || '';

          // Try to get image
          const imageElement = item.querySelector('img');
          const imageUrl = imageElement?.src || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'Alibaba',
            search_query: searchQuery,
          };
        }).filter(item => item.title && item.price && item.title.length > 5);
      }, query);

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
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
      await page.setViewport({ width: 1920, height: 1080 });
      
      const url = `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

      // Wait for any product container
      await page.waitForSelector('[class*="product"], [class*="item"], [class*="card"]', { timeout: 10000 });

      const results = await page.$$eval('[class*="product"], [class*="item"], [class*="card"]', (items, searchQuery) => {
        return items.slice(0, 10).map((item) => {
          const titleSelectors = ['h1', 'h2', 'h3', '[class*="title"]', '[class*="name"]'];
          let title = '';
          for (const selector of titleSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim()) {
              title = element.textContent.trim();
              break;
            }
          }

          const priceSelectors = ['[class*="price"]', '[class*="cost"]'];
          let price = '';
          for (const selector of priceSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim() && /\$|\d/.test(element.textContent)) {
              price = element.textContent.trim();
              break;
            }
          }

          const linkElement = item.querySelector('a');
          const link = linkElement?.href || '';

          const imageElement = item.querySelector('img');
          const imageUrl = imageElement?.src || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'AliExpress',
            search_query: searchQuery,
          };
        }).filter(item => item.title && item.price && item.title.length > 5);
      }, query);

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
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
      await page.setViewport({ width: 1920, height: 1080 });
      
      const url = `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

      // Wait for any product container
      await page.waitForSelector('[class*="item"], [class*="product"], [class*="listing"]', { timeout: 10000 });

      const results = await page.$$eval('[class*="item"], [class*="product"], [class*="listing"]', (items, searchQuery) => {
        return items.slice(0, 10).map((item) => {
          const titleSelectors = ['h1', 'h2', 'h3', '[class*="title"]', '[class*="name"]'];
          let title = '';
          for (const selector of titleSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim()) {
              title = element.textContent.trim();
              break;
            }
          }

          const priceSelectors = ['[class*="price"]', '[class*="cost"]', 'span'];
          let price = '';
          for (const selector of priceSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim() && /\$|\d/.test(element.textContent)) {
              price = element.textContent.trim();
              break;
            }
          }

          const linkElement = item.querySelector('a');
          const link = linkElement?.href || '';

          const imageElement = item.querySelector('img');
          const imageUrl = imageElement?.src || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'eBay',
            search_query: searchQuery,
          };
        }).filter(item => item.title && item.price && item.title.length > 5);
      }, query);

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
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
      await page.setViewport({ width: 1920, height: 1080 });
      
      const url = `https://www.amazon.com/s?k=${encodeURIComponent(query)}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

      // Wait for any product container
      await page.waitForSelector('[class*="product"], [class*="item"], [class*="result"]', { timeout: 10000 });

      const results = await page.$$eval('[class*="product"], [class*="item"], [class*="result"]', (items, searchQuery) => {
        return items.slice(0, 10).map((item) => {
          const titleSelectors = ['h1', 'h2', 'h3', '[class*="title"]', '[class*="name"]'];
          let title = '';
          for (const selector of titleSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim()) {
              title = element.textContent.trim();
              break;
            }
          }

          const priceSelectors = ['[class*="price"]', '[class*="cost"]', 'span'];
          let price = '';
          for (const selector of priceSelectors) {
            const element = item.querySelector(selector);
            if (element?.textContent?.trim() && /\$|\d/.test(element.textContent)) {
              price = element.textContent.trim();
              break;
            }
          }

          const linkElement = item.querySelector('a');
          const link = linkElement?.href || '';

          const imageElement = item.querySelector('img');
          const imageUrl = imageElement?.src || '';

          return {
            title,
            price,
            link,
            image_url: imageUrl,
            source: 'Amazon',
            search_query: searchQuery,
          };
        }).filter(item => item.title && item.price && item.title.length > 5);
      }, query);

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