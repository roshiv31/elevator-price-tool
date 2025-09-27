import { ElevatorPart } from '../../supabaseClient';

export interface ElevatorPartSpec {
  id: string;
  category: string;
  subcategory: string;
  brand: string;
  oemManufacturer?: string;
  partNumber: string;
  oemPartNumber?: string;
  compatibleWith?: string[];
  title: string;
  description: string;
  specifications: Record<string, any>;
  usdPrice: number;
  oemPrice?: number;
  imageUrl: string;
  searchTerms: string[];
  alibabaSearchUrl: string;
  aliexpressSearchUrl: string;
  ebaySearchUrl: string;
  amazonSearchUrl: string;
  isOEM: boolean;
  isBranded: boolean;
}

export class ElevatorPartsDatabase {
  private readonly USD_TO_MYR = 4.75;
  private readonly USD_TO_SGD = 1.35;

  private formatPrice(usdPrice: number, currency: 'USD' | 'MYR' | 'SGD'): string {
    switch (currency) {
      case 'USD':
        return `$${usdPrice.toFixed(2)}`;
      case 'MYR':
        return `RM${(usdPrice * this.USD_TO_MYR).toFixed(2)}`;
      case 'SGD':
        return `S$${(usdPrice * this.USD_TO_SGD).toFixed(2)}`;
      default:
        return `$${usdPrice.toFixed(2)}`;
    }
  }

  private getPartsDatabase(): ElevatorPartSpec[] {
    return [
      // CAR (CABIN) COMPONENTS - EN81-20/50
      {
        id: 'car-sling-001',
        category: 'Car Components',
        subcategory: 'Car Sling/Frame',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-CS-2000-8P',
        oemPartNumber: 'WT-CS-2000-8P',
        compatibleWith: ['Otis OT-CS-2000-8P', 'KONE KN-CS-2000-8P'],
        title: 'Wittur OEM Car Sling Frame 2000kg 8-Person Capacity - Direct Manufacturer',
        description: 'Direct OEM car sling frame from Wittur, rated for 2000kg/8-person capacity. EN81-20 compliant steel construction with integrated safety features.',
        specifications: {
          capacity: '2000kg (8 persons)',
          material: 'Structural Steel',
          construction: 'Welded Frame',
          safetyFeatures: ['Integrated Safety Gear Mounts', 'Guide Shoe Brackets', 'Buffer Stops'],
          compliance: 'EN81-20/50',
          manufacturer: 'Wittur Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 2800.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['car sling', 'car frame', 'elevator frame', 'wittur', 'oem', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+elevator+car+sling+frame+2000kg+8+person+capacity',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+elevator+car+sling+frame+2000kg+8+person+capacity',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+elevator+car+sling+frame+2000kg+8+person+capacity',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+elevator+car+sling+frame+2000kg+8+person+capacity',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'car-platform-001',
        category: 'Car Components',
        subcategory: 'Platform & Safety Plank',
        brand: 'Otis',
        oemManufacturer: 'Wittur',
        partNumber: 'OT-PL-2000-8P',
        oemPartNumber: 'WT-PL-2000-8P',
        compatibleWith: ['Wittur WT-PL-2000-8P'],
        title: 'Otis Car Platform & Safety Plank 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Otis branded car platform with integrated safety plank. OEM manufactured by Wittur, rated for 2000kg/8-person capacity.',
        specifications: {
          capacity: '2000kg (8 persons)',
          material: 'Steel with Anti-Slip Coating',
          thickness: '8mm',
          safetyFeatures: ['Anti-Slip Surface', 'Integrated Safety Plank', 'Buffer Impact Zones'],
          compliance: 'EN81-20/50',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Wittur Group'
        },
        usdPrice: 4200.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['car platform', 'safety plank', 'elevator floor', 'otis', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+elevator+car+platform+safety+plank+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+elevator+car+platform+safety+plank+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+elevator+car+platform+safety+plank+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+elevator+car+platform+safety+plank+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'car-apron-001',
        category: 'Car Components',
        subcategory: 'Car Apron (Toe Guard)',
        brand: 'KONE',
        oemManufacturer: 'Fermator',
        partNumber: 'KN-AP-2000-8P',
        oemPartNumber: 'FM-AP-2000-8P',
        compatibleWith: ['Fermator FM-AP-2000-8P'],
        title: 'KONE Car Apron Toe Guard 2000kg 8-Person - Genuine Branded',
        description: 'Genuine KONE branded car apron (toe guard) with integrated lighting. OEM manufactured by Fermator, provides safety barrier and aesthetic finish.',
        specifications: {
          capacity: '2000kg (8 persons)',
          material: 'Stainless Steel',
          height: '150mm',
          features: ['Integrated LED Lighting', 'Anti-Vandal Coating', 'Quick Release Mechanism'],
          compliance: 'EN81-20/50',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Fermator Group'
        },
        usdPrice: 1800.00,
        oemPrice: 1200.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['car apron', 'toe guard', 'elevator apron', 'kone', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+elevator+car+apron+toe+guard+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+elevator+car+apron+toe+guard+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+elevator+car+apron+toe+guard+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+elevator+car+apron+toe+guard+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'car-cop-001',
        category: 'Car Components',
        subcategory: 'Car Operating Panel (COP)',
        brand: 'Schindler',
        oemManufacturer: 'Step',
        partNumber: 'SC-COP-2000-8P',
        oemPartNumber: 'ST-COP-2000-8P',
        compatibleWith: ['Step ST-COP-2000-8P'],
        title: 'Schindler Car Operating Panel COP 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Schindler branded car operating panel with emergency stop, alarm, intercom, and position indicator. OEM manufactured by Step.',
        specifications: {
          capacity: '2000kg (8 persons)',
          features: ['Emergency Stop', 'Alarm Button', 'Intercom', 'Position Indicator', 'Emergency Light'],
          material: 'Stainless Steel',
          compliance: 'EN81-20/50',
          manufacturer: 'Schindler Group',
          oemManufacturer: 'Step Electronics'
        },
        usdPrice: 2200.00,
        oemPrice: 1500.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['car operating panel', 'cop', 'elevator panel', 'schindler', 'emergency stop'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schindler+elevator+car+operating+panel+COP+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schindler+elevator+car+operating+panel+COP+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schindler+elevator+car+operating+panel+COP+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schindler+elevator+car+operating+panel+COP+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },

      // LANDING ENTRANCES - EN81-20/50
      {
        id: 'landing-door-001',
        category: 'Landing Entrances',
        subcategory: 'Landing Door Panels',
        brand: 'Fermator',
        oemManufacturer: 'Fermator',
        partNumber: 'FM-LD-2000-8P-2P',
        oemPartNumber: 'FM-LD-2000-8P-2P',
        compatibleWith: ['Otis OT-LD-2000-8P-2P', 'KONE KN-LD-2000-8P-2P'],
        title: 'Fermator OEM Landing Door Panels 2000kg 8-Person 2-Panel - Direct Manufacturer',
        description: 'Direct OEM landing door panels from Fermator, rated for 2000kg/8-person capacity. 2-panel design with integrated safety features.',
        specifications: {
          capacity: '2000kg (8 persons)',
          panels: '2-Panel',
          material: 'Stainless Steel',
          thickness: '1.5mm',
          safetyFeatures: ['Door Interlock System', 'Safety Edges', 'Light Curtain Ready'],
          compliance: 'EN81-20/50',
          manufacturer: 'Fermator Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 3200.00,
        oemPrice: 3200.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['landing door', 'door panels', 'elevator doors', 'fermator', 'oem', '2-panel'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Fermator+OEM+elevator+landing+door+panels+2000kg+8+person+2+panel',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Fermator+OEM+elevator+landing+door+panels+2000kg+8+person+2+panel',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Fermator+OEM+elevator+landing+door+panels+2000kg+8+person+2+panel',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Fermator+OEM+elevator+landing+door+panels+2000kg+8+person+2+panel',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'door-operator-001',
        category: 'Landing Entrances',
        subcategory: 'Door Operators',
        brand: 'Otis',
        oemManufacturer: 'Fermator',
        partNumber: 'OT-DO-2000-8P',
        oemPartNumber: 'FM-DO-2000-8P',
        compatibleWith: ['Fermator FM-DO-2000-8P'],
        title: 'Otis Door Operator 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Otis branded door operator with variable speed control and safety monitoring. OEM manufactured by Fermator.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Variable Speed',
          power: '0.75kW',
          features: ['Safety Monitoring', 'Variable Speed Control', 'Emergency Operation'],
          compliance: 'EN81-20/50',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Fermator Group'
        },
        usdPrice: 3800.00,
        oemPrice: 2500.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['door operator', 'elevator door', 'otis', '2000kg', 'variable speed'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+elevator+door+operator+2000kg+8+person+variable+speed',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+elevator+door+operator+2000kg+8+person+variable+speed',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+elevator+door+operator+2000kg+8+person+variable+speed',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+elevator+door+operator+2000kg+8+person+variable+speed',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'door-interlock-001',
        category: 'Landing Entrances',
        subcategory: 'Door Interlocks & Lock Monitoring',
        brand: 'KONE',
        oemManufacturer: 'Fermator',
        partNumber: 'KN-DI-2000-8P',
        oemPartNumber: 'FM-DI-2000-8P',
        compatibleWith: ['Fermator FM-DI-2000-8P'],
        title: 'KONE Door Interlock & Lock Monitoring 2000kg 8-Person - Genuine Branded',
        description: 'Genuine KONE branded door interlock system with integrated lock monitoring and safety circuits. OEM manufactured by Fermator.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Mechanical-Electrical',
          features: ['Lock Monitoring', 'Safety Circuit Integration', 'Emergency Release'],
          compliance: 'EN81-20/50',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Fermator Group'
        },
        usdPrice: 1200.00,
        oemPrice: 800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['door interlock', 'lock monitoring', 'elevator safety', 'kone', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+elevator+door+interlock+lock+monitoring+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+elevator+door+interlock+lock+monitoring+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+elevator+door+interlock+lock+monitoring+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+elevator+door+interlock+lock+monitoring+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },

      // HOISTWAY (SHAFT) & PIT - EN81-20/50
      {
        id: 'guide-rails-001',
        category: 'Hoistway & Pit',
        subcategory: 'Guide Rails',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-GR-2000-8P-3M',
        oemPartNumber: 'WT-GR-2000-8P-3M',
        compatibleWith: ['Otis OT-GR-2000-8P-3M', 'KONE KN-GR-2000-8P-3M'],
        title: 'Wittur OEM Guide Rails 2000kg 8-Person 3M Length - Direct Manufacturer',
        description: 'Direct OEM guide rails from Wittur, rated for 2000kg/8-person capacity. 3-meter length with integrated fishplates and brackets.',
        specifications: {
          capacity: '2000kg (8 persons)',
          length: '3 meters',
          material: 'T-Section Steel',
          thickness: '8mm',
          features: ['Integrated Fishplates', 'Mounting Brackets', 'Anti-Corrosion Coating'],
          compliance: 'EN81-20/50',
          manufacturer: 'Wittur Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 450.00,
        oemPrice: 450.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['guide rails', 'elevator rails', 'wittur', 'oem', '3m', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+elevator+guide+rails+2000kg+8+person+3m+length',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+elevator+guide+rails+2000kg+8+person+3m+length',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+elevator+guide+rails+2000kg+8+person+3m+length',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+elevator+guide+rails+2000kg+8+person+3m+length',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'guide-shoes-001',
        category: 'Hoistway & Pit',
        subcategory: 'Guide Shoes',
        brand: 'Otis',
        oemManufacturer: 'Wittur',
        partNumber: 'OT-GS-2000-8P-R',
        oemPartNumber: 'WT-GS-2000-8P-R',
        compatibleWith: ['Wittur WT-GS-2000-8P-R'],
        title: 'Otis Guide Shoes Roller Type 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Otis branded roller guide shoes with integrated safety features. OEM manufactured by Wittur, provides smooth operation.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Roller Type',
          material: 'Steel with Nylon Rollers',
          features: ['Smooth Operation', 'Wear Indicators', 'Easy Adjustment'],
          compliance: 'EN81-20/50',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Wittur Group'
        },
        usdPrice: 280.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['guide shoes', 'roller shoes', 'elevator shoes', 'otis', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+elevator+guide+shoes+roller+type+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+elevator+guide+shoes+roller+type+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+elevator+guide+shoes+roller+type+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+elevator+guide+shoes+roller+type+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'buffers-001',
        category: 'Hoistway & Pit',
        subcategory: 'Buffers',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-BF-2000-8P-P',
        oemPartNumber: 'WT-BF-2000-8P-P',
        compatibleWith: ['Otis OT-BF-2000-8P-P', 'KONE KN-BF-2000-8P-P'],
        title: 'Wittur OEM Polyurethane Buffers 2000kg 8-Person - Direct Manufacturer',
        description: 'Direct OEM polyurethane buffers from Wittur, rated for 2000kg/8-person capacity. EN81-20 compliant energy absorption.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Polyurethane',
          material: 'High-Density Polyurethane',
          features: ['Energy Absorption', 'Long Service Life', 'Easy Installation'],
          compliance: 'EN81-20/50',
          manufacturer: 'Wittur Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 320.00,
        oemPrice: 320.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['buffers', 'polyurethane buffers', 'elevator buffers', 'wittur', 'oem', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+elevator+polyurethane+buffers+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+elevator+polyurethane+buffers+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+elevator+polyurethane+buffers+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+elevator+polyurethane+buffers+2000kg+8+person',
        isOEM: true,
        isBranded: false
      },

      // SAFETY DEVICES - EN81-20/50 (CRITICAL COMPONENTS)
      {
        id: 'governor-001',
        category: 'Safety Devices',
        subcategory: 'Overspeed Governor',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-GV-2000-8P-1.6',
        oemPartNumber: 'WT-GV-2000-8P-1.6',
        compatibleWith: ['Otis OT-GV-2000-8P-1.6', 'KONE KN-GV-2000-8P-1.6'],
        title: 'Wittur OEM Overspeed Governor 2000kg 8-Person 1.6m/s - Direct Manufacturer',
        description: 'Direct OEM overspeed governor from Wittur, rated for 2000kg/8-person capacity at 1.6m/s. EN81-20 compliant safety device.',
        specifications: {
          capacity: '2000kg (8 persons)',
          speed: '1.6 m/s',
          type: 'Centrifugal Governor',
          features: ['Rope Actuation', 'Tripping Mechanism', 'Safety Switches'],
          compliance: 'EN81-20/50',
          manufacturer: 'Wittur Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 2800.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['governor', 'overspeed governor', 'elevator safety', 'wittur', 'oem', '1.6m/s'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+elevator+overspeed+governor+2000kg+8+person+1.6m+s',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+elevator+overspeed+governor+2000kg+8+person+1.6m+s',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+elevator+overspeed+governor+2000kg+8+person+1.6m+s',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+elevator+overspeed+governor+2000kg+8+person+1.6m+s',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'safety-gear-001',
        category: 'Safety Devices',
        subcategory: 'Car Safety Gear',
        brand: 'KONE',
        oemManufacturer: 'Wittur',
        partNumber: 'KN-SG-2000-8P-P',
        oemPartNumber: 'WT-SG-2000-8P-P',
        compatibleWith: ['Wittur WT-SG-2000-8P-P'],
        title: 'KONE Car Safety Gear Progressive Type 2000kg 8-Person - Genuine Branded',
        description: 'Genuine KONE branded progressive safety gear with integrated monitoring. OEM manufactured by Wittur, provides smooth deceleration.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Progressive',
          material: 'Steel with Friction Linings',
          features: ['Smooth Deceleration', 'Monitoring System', 'Easy Reset'],
          compliance: 'EN81-20/50',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Wittur Group'
        },
        usdPrice: 4200.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['safety gear', 'car safety gear', 'progressive safety', 'kone', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+elevator+car+safety+gear+progressive+type+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+elevator+car+safety+gear+progressive+type+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+elevator+car+safety+gear+progressive+type+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+elevator+car+safety+gear+progressive+type+2000kg+8+person',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'limit-switches-001',
        category: 'Safety Devices',
        subcategory: 'Limit Switches',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SM-LS-2000-8P-U',
        oemPartNumber: 'SM-LS-2000-8P-U',
        compatibleWith: ['Otis OT-LS-2000-8P-U', 'KONE KN-LS-2000-8P-U'],
        title: 'Schmersal OEM Upper Limit Switch 2000kg 8-Person - Direct Manufacturer',
        description: 'Direct OEM upper limit switch from Schmersal, rated for 2000kg/8-person capacity. EN81-20 compliant safety monitoring.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Upper Limit',
          material: 'Stainless Steel',
          features: ['Safety Monitoring', 'Easy Adjustment', 'Reliable Operation'],
          compliance: 'EN81-20/50',
          manufacturer: 'Schmersal Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 180.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['limit switch', 'upper limit', 'elevator safety', 'schmersal', 'oem', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schmersal+OEM+elevator+upper+limit+switch+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schmersal+OEM+elevator+upper+limit+switch+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schmersal+OEM+elevator+upper+limit+switch+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schmersal+OEM+elevator+upper+limit+switch+2000kg+8+person',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'limit-switches-002',
        category: 'Safety Devices',
        subcategory: 'Limit Switches',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SM-LS-2000-8P-L',
        oemPartNumber: 'SM-LS-2000-8P-L',
        compatibleWith: ['Otis OT-LS-2000-8P-L', 'KONE KN-LS-2000-8P-L'],
        title: 'Schmersal OEM Lower Limit Switch 2000kg 8-Person - Direct Manufacturer',
        description: 'Direct OEM lower limit switch from Schmersal, rated for 2000kg/8-person capacity. EN81-20 compliant safety monitoring.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Lower Limit',
          material: 'Stainless Steel',
          features: ['Safety Monitoring', 'Easy Adjustment', 'Reliable Operation'],
          compliance: 'EN81-20/50',
          manufacturer: 'Schmersal Group',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 180.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['limit switch', 'lower limit', 'elevator safety', 'schmersal', 'oem', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schmersal+OEM+elevator+lower+limit+switch+2000kg+8+person',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schmersal+OEM+elevator+lower+limit+switch+2000kg+8+person',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schmersal+OEM+elevator+lower+limit+switch+2000kg+8+person',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schmersal+OEM+elevator+lower+limit+switch+2000kg+8+person',
        isOEM: true,
        isBranded: false
      },

      // DRIVE SYSTEM - EN81-20/50
      {
        id: 'traction-motor-001',
        category: 'Drive System',
        subcategory: 'Traction Motor',
        brand: 'KONE',
        oemManufacturer: 'Torin Drive',
        partNumber: 'KN-TM-2000-8P-1.6',
        oemPartNumber: 'TD-TM-2000-8P-1.6',
        compatibleWith: ['Torin Drive TD-TM-2000-8P-1.6'],
        title: 'KONE Traction Motor 2000kg 8-Person 1.6m/s - Genuine Branded',
        description: 'Genuine KONE branded traction motor with integrated brake and encoder. OEM manufactured by Torin Drive, provides reliable operation.',
        specifications: {
          capacity: '2000kg (8 persons)',
          speed: '1.6 m/s',
          power: '15 kW',
          type: 'Gearless Traction',
          features: ['Integrated Brake', 'Encoder Feedback', 'Efficient Operation'],
          compliance: 'EN81-20/50',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Torin Drive'
        },
        usdPrice: 8500.00,
        oemPrice: 5500.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['traction motor', 'elevator motor', 'kone', '15kw', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+elevator+traction+motor+2000kg+8+person+1.6m+s+15kw',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+elevator+traction+motor+2000kg+8+person+1.6m+s+15kw',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+elevator+traction+motor+2000kg+8+person+1.6m+s+15kw',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+elevator+traction+motor+2000kg+8+person+1.6m+s+15kw',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'brake-system-001',
        category: 'Drive System',
        subcategory: 'Brake System',
        brand: 'Otis',
        oemManufacturer: 'Torin',
        partNumber: 'OT-BS-2000-8P',
        oemPartNumber: 'TR-BS-2000-8P',
        compatibleWith: ['Torin TR-BS-2000-8P'],
        title: 'Otis Brake System 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Otis branded brake system with manual release and monitoring. OEM manufactured by Torin, provides reliable safety.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'Electromagnetic',
          material: 'Steel with Friction Linings',
          features: ['Manual Release', 'Monitoring System', 'Easy Adjustment'],
          compliance: 'EN81-20/50',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Torin Drive'
        },
        usdPrice: 3200.00,
        oemPrice: 2100.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['brake system', 'elevator brake', 'otis', '2000kg', 'electromagnetic'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+elevator+brake+system+2000kg+8+person+electromagnetic',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+elevator+brake+system+2000kg+8+person+electromagnetic',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+elevator+brake+system+2000kg+8+person+electromagnetic',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+elevator+brake+system+2000kg+8+person+electromagnetic',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'controller-001',
        category: 'Drive System',
        subcategory: 'Controller Cabinet',
        brand: 'Schindler',
        oemManufacturer: 'Step',
        partNumber: 'SC-CT-2000-8P',
        oemPartNumber: 'ST-CT-2000-8P',
        compatibleWith: ['Step ST-CT-2000-8P'],
        title: 'Schindler Controller Cabinet 2000kg 8-Person - Genuine Branded',
        description: 'Genuine Schindler branded controller cabinet with PLC and safety circuits. OEM manufactured by Step, provides comprehensive control.',
        specifications: {
          capacity: '2000kg (8 persons)',
          type: 'PLC Based',
          features: ['Safety Circuits', 'I/O Boards', 'Relay System'],
          compliance: 'EN81-20/50',
          manufacturer: 'Schindler Group',
          oemManufacturer: 'Step Electronics'
        },
        usdPrice: 6800.00,
        oemPrice: 4500.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['controller', 'elevator controller', 'schindler', 'plc', '2000kg'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schindler+elevator+controller+cabinet+2000kg+8+person+PLC',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schindler+elevator+controller+cabinet+2000kg+8+person+PLC',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schindler+elevator+controller+cabinet+2000kg+8+person+PLC',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schindler+elevator+controller+cabinet+2000kg+8+person+PLC',
        isOEM: false,
        isBranded: true
      },

      // WIRE ROPES - OEM + BRANDED (Cross-Referenced)
      {
        id: 'wr-oem-001',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'Kiswire',
        oemManufacturer: 'Kiswire',
        partNumber: 'KW-7X19-14-1000',
        oemPartNumber: 'KW-7X19-14-1000',
        compatibleWith: ['Otis OT-WR-7X19-14-1000', 'KONE KN-WR-7X19-14-1000'],
        title: 'Kiswire OEM Traction Wire Rope 7x19 SFC 1/4" x 1000ft - Direct from Manufacturer',
        description: 'Direct OEM traction wire rope from Kiswire, the original manufacturer. 7x19 SFC construction, 1/4" diameter, 1000ft length. Compatible with Otis and KONE systems.',
        specifications: {
          diameter: '1/4"',
          construction: '7x19 SFC',
          length: '1000ft',
          breakingStrength: '12,500 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 0.35,
          manufacturer: 'Kiswire Co., Ltd.',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 350.00,
        oemPrice: 350.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['kiswire', 'wire rope', 'oem', 'traction cable', 'elevator cable', 'direct manufacturer'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Kiswire+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Kiswire+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Kiswire+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Kiswire+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'wr-branded-001',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'Otis',
        oemManufacturer: 'Kiswire',
        partNumber: 'OT-WR-7X19-14-1000',
        oemPartNumber: 'KW-7X19-14-1000',
        compatibleWith: ['Kiswire KW-7X19-14-1000'],
        title: 'Otis Traction Wire Rope 7x19 SFC 1/4" x 1000ft - Genuine Otis Branded',
        description: 'Genuine Otis branded traction wire rope. OEM manufactured by Kiswire, branded by Otis. 7x19 SFC construction, 1/4" diameter, 1000ft length.',
        specifications: {
          diameter: '1/4"',
          construction: '7x19 SFC',
          length: '1000ft',
          breakingStrength: '12,500 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 0.85,
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Kiswire Co., Ltd.',
          warranty: '2 years'
        },
        usdPrice: 850.00,
        oemPrice: 350.00,
        imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['otis', 'wire rope', 'branded', 'traction cable', 'elevator cable', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+genuine+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+genuine+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+genuine+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+genuine+elevator+traction+wire+rope+7x19+SFC+1/4+inch+1000ft+branded',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'wr-oem-002',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'Gustav Wolf',
        oemManufacturer: 'Gustav Wolf',
        partNumber: 'GW-8X19-38-500',
        oemPartNumber: 'GW-8X19-38-500',
        compatibleWith: ['KONE KN-WR-8X19-38-500', 'Schindler SC-WR-8X19-38-500'],
        title: 'Gustav Wolf OEM Traction Wire Rope 8x19 SFC 3/8" x 500ft - Direct from Manufacturer',
        description: 'Direct OEM traction wire rope from Gustav Wolf, the original manufacturer. 8x19 SFC construction, 3/8" diameter, 500ft length. Compatible with KONE and Schindler systems.',
        specifications: {
          diameter: '3/8"',
          construction: '8x19 SFC',
          length: '500ft',
          breakingStrength: '28,000 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 0.65,
          manufacturer: 'Gustav Wolf GmbH',
          oemFor: ['KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 325.00,
        oemPrice: 325.00,
        imageUrl: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['gustav wolf', 'wire rope', 'oem', 'traction cable', 'elevator cable', 'direct manufacturer'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Gustav+Wolf+OEM+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Gustav+Wolf+OEM+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Gustav+Wolf+OEM+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Gustav+Wolf+OEM+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'wr-branded-002',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'KONE',
        oemManufacturer: 'Gustav Wolf',
        partNumber: 'KN-WR-8X19-38-500',
        oemPartNumber: 'GW-8X19-38-500',
        compatibleWith: ['Gustav Wolf GW-8X19-38-500'],
        title: 'KONE Traction Wire Rope 8x19 SFC 3/8" x 500ft - Genuine KONE Branded',
        description: 'Genuine KONE branded traction wire rope. OEM manufactured by Gustav Wolf, branded by KONE. 8x19 SFC construction, 3/8" diameter, 500ft length.',
        specifications: {
          diameter: '3/8"',
          construction: '8x19 SFC',
          length: '500ft',
          breakingStrength: '28,000 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 1.25,
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Gustav Wolf GmbH',
          warranty: '2 years'
        },
        usdPrice: 625.00,
        oemPrice: 325.00,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['kone', 'wire rope', 'branded', 'traction cable', 'elevator cable', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+genuine+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+genuine+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+genuine+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+genuine+elevator+traction+wire+rope+8x19+SFC+3/8+inch+500ft+branded',
        isOEM: false,
        isBranded: true
      },

      // CHINESE MANUFACTURERS - ULTRA COMPETITIVE PRICING
      {
        id: 'wr-chinese-001',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'Shenyang Brilliant',
        oemManufacturer: 'Shenyang Brilliant',
        partNumber: 'SB-WR-7X19-14-500',
        oemPartNumber: 'SB-WR-7X19-14-500',
        compatibleWith: ['Otis OT-WR-7X19-14-500', 'KONE KN-WR-7X19-14-500'],
        title: 'Shenyang Brilliant Traction Wire Rope 7x19 SFC 1/4" x 500ft - Best Value OEM',
        description: 'Ultra-competitive OEM traction wire rope from Shenyang Brilliant Elevator Co., Ltd. 7x19 SFC construction, 1/4" diameter, 500ft length. Compatible with major brands.',
        specifications: {
          diameter: '1/4"',
          construction: '7x19 SFC',
          length: '500ft',
          breakingStrength: '12,500 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 0.30,
          manufacturer: 'Shenyang Brilliant Elevator Co., Ltd.',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 150.00,
        oemPrice: 150.00,
        imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['shenyang brilliant', 'wire rope', 'oem', 'traction cable', 'elevator cable', 'best value', 'chinese manufacturer'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Shenyang+Brilliant+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+500ft+best+value',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Shenyang+Brilliant+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+500ft+best+value',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Shenyang+Brilliant+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+500ft+best+value',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Shenyang+Brilliant+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+500ft+best+value',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'wr-chinese-002',
        category: 'Wire Rope',
        subcategory: 'Traction Wire Rope',
        brand: 'Dongnan Elevator',
        oemManufacturer: 'Dongnan Elevator',
        partNumber: 'DE-WR-7X19-14-600',
        oemPartNumber: 'DE-WR-7X19-14-600',
        compatibleWith: ['Otis OT-WR-7X19-14-600', 'KONE KN-WR-7X19-14-600'],
        title: 'Dongnan Elevator Traction Wire Rope 7x19 SFC 1/4" x 600ft - Best Price OEM',
        description: 'Ultra-competitive OEM traction wire rope from Dongnan Elevator Co., Ltd. 7x19 SFC construction, 1/4" diameter, 600ft length. Factory direct pricing.',
        specifications: {
          diameter: '1/4"',
          construction: '7x19 SFC',
          length: '600ft',
          breakingStrength: '12,500 lbs',
          application: 'Elevator Hoisting',
          material: 'Galvanized Steel',
          pricePerFoot: 0.28,
          manufacturer: 'Dongnan Elevator Co., Ltd.',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 168.00,
        oemPrice: 168.00,
        imageUrl: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['dongnan elevator', 'wire rope', 'oem', 'traction cable', 'elevator cable', 'best price', 'chinese manufacturer'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Dongnan+Elevator+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+600ft+best+price',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Dongnan+Elevator+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+600ft+best+price',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Dongnan+Elevator+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+600ft+best+price',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Dongnan+Elevator+OEM+elevator+traction+wire+rope+7x19+SFC+1/4+inch+600ft+best+price',
        isOEM: true,
        isBranded: false
      },

      // TRACTION MOTORS - OEM + BRANDED
      {
        id: 'tm-oem-001',
        category: 'Traction Motor',
        subcategory: 'EcoDisc Motor',
        brand: 'Torin Drive',
        oemManufacturer: 'Torin Drive',
        partNumber: 'TD-ED-15HP-460',
        oemPartNumber: 'TD-ED-15HP-460',
        compatibleWith: ['KONE KN-ED-15HP-460', 'Otis OT-ED-15HP-460'],
        title: 'Torin Drive OEM EcoDisc Traction Motor 15HP 460V 3PH - Direct from Manufacturer',
        description: 'Direct OEM EcoDisc traction motor from Torin Drive. 15HP, 460V, 3-phase. Energy efficient design. Compatible with KONE and Otis systems.',
        specifications: {
          type: 'EcoDisc Traction',
          power: '15HP',
          voltage: '460V',
          phase: '3PH',
          speed: '1750 RPM',
          efficiency: 'IE3',
          application: 'Elevator Drive',
          manufacturer: 'Torin Drive Systems',
          oemFor: ['KONE', 'Otis', 'Schindler']
        },
        usdPrice: 2800.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['torin drive', 'motor', 'ecodisc', 'traction motor', 'elevator motor', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Torin+Drive+OEM+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Torin+Drive+OEM+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Torin+Drive+OEM+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Torin+Drive+OEM+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'tm-branded-001',
        category: 'Traction Motor',
        subcategory: 'EcoDisc Motor',
        brand: 'KONE',
        oemManufacturer: 'Torin Drive',
        partNumber: 'KN-ED-15HP-460',
        oemPartNumber: 'TD-ED-15HP-460',
        compatibleWith: ['Torin Drive TD-ED-15HP-460'],
        title: 'KONE EcoDisc Traction Motor 15HP 460V 3PH - Genuine KONE Branded',
        description: 'Genuine KONE branded EcoDisc traction motor. OEM manufactured by Torin Drive, branded by KONE. 15HP, 460V, 3-phase with KONE software integration.',
        specifications: {
          type: 'EcoDisc Traction',
          power: '15HP',
          voltage: '460V',
          phase: '3PH',
          speed: '1750 RPM',
          efficiency: 'IE3',
          application: 'Elevator Drive',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Torin Drive Systems',
          warranty: '3 years',
          software: 'KONE EcoDisc Control'
        },
        usdPrice: 4200.00,
        oemPrice: 2800.00,
        imageUrl: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['kone', 'motor', 'ecodisc', 'traction motor', 'elevator motor', 'branded', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+genuine+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+genuine+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+genuine+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+genuine+EcoDisc+traction+motor+15HP+460V+3+phase+elevator+branded',
        isOEM: false,
        isBranded: true
      },

      // BRAKE SYSTEMS - OEM + BRANDED
      {
        id: 'br-oem-001',
        category: 'Brake System',
        subcategory: 'Electromagnetic Brake',
        brand: 'Torin',
        oemManufacturer: 'Torin',
        partNumber: 'TR-EMB-2000N',
        oemPartNumber: 'TR-EMB-2000N',
        compatibleWith: ['KONE KN-EMB-2000N', 'Otis OT-EMB-2000N'],
        title: 'Torin OEM Electromagnetic Brake 2000N - Direct from Manufacturer',
        description: 'Direct OEM electromagnetic brake from Torin. 2000N holding force, 110V DC. Compatible with KONE and Otis traction machines.',
        specifications: {
          type: 'Electromagnetic Brake',
          holdingForce: '2000N',
          voltage: '110V DC',
          current: '1.8A',
          application: 'Traction Machine',
          manufacturer: 'Torin Corporation',
          oemFor: ['KONE', 'Otis', 'Schindler']
        },
        usdPrice: 180.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['torin', 'brake', 'electromagnetic brake', 'elevator brake', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Torin+OEM+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Torin+OEM+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Torin+OEM+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Torin+OEM+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'br-branded-001',
        category: 'Brake System',
        subcategory: 'Electromagnetic Brake',
        brand: 'KONE',
        oemManufacturer: 'Torin',
        partNumber: 'KN-EMB-2000N',
        oemPartNumber: 'TR-EMB-2000N',
        compatibleWith: ['Torin TR-EMB-2000N'],
        title: 'KONE Electromagnetic Brake 2000N - Genuine KONE Branded',
        description: 'Genuine KONE branded electromagnetic brake. OEM manufactured by Torin, branded by KONE. 2000N holding force, 110V DC with KONE safety certification.',
        specifications: {
          type: 'Electromagnetic Brake',
          holdingForce: '2000N',
          voltage: '110V DC',
          current: '1.8A',
          application: 'Traction Machine',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'Torin Corporation',
          warranty: '2 years',
          certification: 'KONE Safety Certified'
        },
        usdPrice: 450.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['kone', 'brake', 'electromagnetic brake', 'elevator brake', 'branded', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+genuine+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+genuine+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+genuine+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+genuine+electromagnetic+brake+2000N+110V+DC+elevator+traction+machine+branded',
        isOEM: false,
        isBranded: true
      },

      // CONTROLLERS - OEM + BRANDED
      {
        id: 'ctrl-oem-001',
        category: 'Controller',
        subcategory: 'Main Controller',
        brand: 'Step',
        oemManufacturer: 'Step',
        partNumber: 'ST-MC-2000',
        oemPartNumber: 'ST-MC-2000',
        compatibleWith: ['Otis OT-MC-2000', 'KONE KN-MC-2000'],
        title: 'Step OEM Main Controller 2000 - Direct from Manufacturer',
        description: 'Direct OEM main controller from Step. Advanced elevator control system with modern features. Compatible with Otis and KONE installations.',
        specifications: {
          type: 'Main Controller',
          model: '2000',
          processor: '32-bit ARM',
          memory: '512MB',
          inputs: '64',
          outputs: '32',
          application: 'Elevator Control',
          manufacturer: 'Step Electronics',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 1200.00,
        oemPrice: 1200.00,
        imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['step', 'controller', 'main controller', 'elevator controller', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Step+OEM+main+controller+2000+elevator+control+system+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Step+OEM+main+controller+2000+elevator+control+system+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Step+OEM+main+controller+2000+elevator+control+system+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Step+OEM+main+controller+2000+elevator+control+system+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'ctrl-branded-001',
        category: 'Controller',
        subcategory: 'Main Controller',
        brand: 'Otis',
        oemManufacturer: 'Step',
        partNumber: 'OT-MC-2000',
        oemPartNumber: 'ST-MC-2000',
        compatibleWith: ['Step ST-MC-2000'],
        title: 'Otis Main Controller 2000 - Genuine Otis Branded',
        description: 'Genuine Otis branded main controller. OEM manufactured by Step, branded by Otis. Advanced elevator control system with Otis software integration.',
        specifications: {
          type: 'Main Controller',
          model: '2000',
          processor: '32-bit ARM',
          memory: '512MB',
          inputs: '64',
          outputs: '32',
          application: 'Elevator Control',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Step Electronics',
          warranty: '3 years',
          software: 'Otis Compass Control'
        },
        usdPrice: 2800.00,
        oemPrice: 1200.00,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['otis', 'controller', 'main controller', 'elevator controller', 'branded', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+genuine+main+controller+2000+elevator+control+system+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+genuine+main+controller+2000+elevator+control+system+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+genuine+main+controller+2000+elevator+control+system+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+genuine+main+controller+2000+elevator+control+system+branded',
        isOEM: false,
        isBranded: true
      },

      // DOOR OPERATORS - OEM + BRANDED
      {
        id: 'door-oem-001',
        category: 'Door Operator',
        subcategory: 'Car Door Operator',
        brand: 'Fermator',
        oemManufacturer: 'Fermator',
        partNumber: 'FM-CDO-1000',
        oemPartNumber: 'FM-CDO-1000',
        compatibleWith: ['Otis OT-CDO-1000', 'KONE KN-CDO-1000'],
        title: 'Fermator OEM Car Door Operator 1000kg - Direct from Manufacturer',
        description: 'Direct OEM car door operator from Fermator. 1000kg capacity, smooth operation. Compatible with Otis and KONE door systems.',
        specifications: {
          type: 'Car Door Operator',
          capacity: '1000kg',
          speed: '0.8 m/s',
          power: '0.75kW',
          voltage: '230V AC',
          application: 'Car Door Operation',
          manufacturer: 'Fermator AB',
          oemFor: ['Otis', 'KONE', 'Schindler']
        },
        usdPrice: 850.00,
        oemPrice: 850.00,
        imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['fermator', 'door operator', 'car door operator', 'elevator door', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Fermator+OEM+car+door+operator+1000kg+elevator+door+system+direct+manufacturer',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Fermator+OEM+car+door+operator+1000kg+elevator+door+system+direct+manufacturer',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Fermator+OEM+car+door+operator+1000kg+elevator+door+system+direct+manufacturer',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Fermator+OEM+car+door+operator+1000kg+elevator+door+system+direct+manufacturer',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'door-branded-001',
        category: 'Door Operator',
        subcategory: 'Car Door Operator',
        brand: 'Otis',
        oemManufacturer: 'Fermator',
        partNumber: 'OT-CDO-1000',
        oemPartNumber: 'FM-CDO-1000',
        compatibleWith: ['Fermator FM-CDO-1000'],
        title: 'Otis Car Door Operator 1000kg - Genuine Otis Branded',
        description: 'Genuine Otis branded car door operator. OEM manufactured by Fermator, branded by Otis. 1000kg capacity with Otis door control integration.',
        specifications: {
          type: 'Car Door Operator',
          capacity: '1000kg',
          speed: '0.8 m/s',
          power: '0.75kW',
          voltage: '230V AC',
          application: 'Car Door Operation',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Fermator AB',
          warranty: '2 years',
          software: 'Otis Door Control'
        },
        usdPrice: 1800.00,
        oemPrice: 850.00,
        imageUrl: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['otis', 'door operator', 'car door operator', 'elevator door', 'branded', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+genuine+car+door+operator+1000kg+elevator+door+system+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+genuine+car+door+operator+1000kg+elevator+door+system+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+genuine+car+door+operator+1000kg+elevator+door+system+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+genuine+car+door+operator+1000kg+elevator+door+system+branded',
        isOEM: false,
        isBranded: true
      },

      // EN 81 STANDARD COMPONENTS - SAFETY CRITICAL
      // LIMIT SWITCHES
      {
        id: 'ls-oem-001',
        category: 'Limit Switch',
        subcategory: 'Upper Limit Switch',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SM-ULS-24V',
        oemPartNumber: 'SM-ULS-24V',
        compatibleWith: ['Otis OT-ULS-24V', 'KONE KN-ULS-24V', 'Schindler SC-ULS-24V'],
        title: 'Schmersal OEM Upper Limit Switch 24V - EN 81 Compliant',
        description: 'Direct OEM upper limit switch from Schmersal. EN 81 compliant safety device for elevator hoistway. 24V operation, normally closed contact.',
        specifications: {
          type: 'Upper Limit Switch',
          voltage: '24V DC',
          contact: 'Normally Closed',
          protection: 'IP65',
          application: 'Elevator Hoistway Safety',
          standard: 'EN 81-20',
          manufacturer: 'Schmersal GmbH',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 85.00,
        oemPrice: 85.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['schmersal', 'limit switch', 'upper limit switch', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schmersal+OEM+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schmersal+OEM+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schmersal+OEM+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schmersal+OEM+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'ls-branded-001',
        category: 'Limit Switch',
        subcategory: 'Upper Limit Switch',
        brand: 'Otis',
        oemManufacturer: 'Schmersal',
        partNumber: 'OT-ULS-24V',
        oemPartNumber: 'SM-ULS-24V',
        compatibleWith: ['Schmersal SM-ULS-24V'],
        title: 'Otis Upper Limit Switch 24V - Genuine Otis Branded EN 81 Compliant',
        description: 'Genuine Otis branded upper limit switch. OEM manufactured by Schmersal, branded by Otis. EN 81 compliant safety device with Otis certification.',
        specifications: {
          type: 'Upper Limit Switch',
          voltage: '24V DC',
          contact: 'Normally Closed',
          protection: 'IP65',
          application: 'Elevator Hoistway Safety',
          standard: 'EN 81-20',
          manufacturer: 'Otis Elevator Company',
          oemManufacturer: 'Schmersal GmbH',
          warranty: '2 years',
          certification: 'Otis Safety Certified'
        },
        usdPrice: 180.00,
        oemPrice: 85.00,
        imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['otis', 'limit switch', 'upper limit switch', 'elevator safety', 'en 81', 'branded', 'genuine'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Otis+genuine+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant+branded',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Otis+genuine+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant+branded',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Otis+genuine+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant+branded',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Otis+genuine+upper+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant+branded',
        isOEM: false,
        isBranded: true
      },
      {
        id: 'ls-oem-002',
        category: 'Limit Switch',
        subcategory: 'Lower Limit Switch',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SM-LLS-24V',
        oemPartNumber: 'SM-LLS-24V',
        compatibleWith: ['Otis OT-LLS-24V', 'KONE KN-LLS-24V', 'Schindler SC-LLS-24V'],
        title: 'Schmersal OEM Lower Limit Switch 24V - EN 81 Compliant',
        description: 'Direct OEM lower limit switch from Schmersal. EN 81 compliant safety device for elevator hoistway. 24V operation, normally closed contact.',
        specifications: {
          type: 'Lower Limit Switch',
          voltage: '24V DC',
          contact: 'Normally Closed',
          protection: 'IP65',
          application: 'Elevator Hoistway Safety',
          standard: 'EN 81-20',
          manufacturer: 'Schmersal GmbH',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 85.00,
        oemPrice: 85.00,
        imageUrl: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['schmersal', 'limit switch', 'lower limit switch', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schmersal+OEM+lower+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schmersal+OEM+lower+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schmersal+OEM+lower+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schmersal+OEM+lower+limit+switch+24V+DC+elevator+hoistway+safety+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // SAFETY GEAR - EN 81 COMPLIANT
      {
        id: 'sg-oem-001',
        category: 'Safety Gear',
        subcategory: 'Progressive Safety Gear',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-PSG-1000KG',
        oemPartNumber: 'WT-PSG-1000KG',
        compatibleWith: ['Otis OT-PSG-1000KG', 'KONE KN-PSG-1000KG', 'Schindler SC-PSG-1000KG'],
        title: 'Wittur OEM Progressive Safety Gear 1000kg - EN 81 Compliant',
        description: 'Direct OEM progressive safety gear from Wittur. EN 81 compliant car safety device. 1000kg capacity, progressive activation.',
        specifications: {
          type: 'Progressive Safety Gear',
          capacity: '1000kg',
          activationSpeed: '115% of rated speed',
          application: 'Elevator Car Safety',
          standard: 'EN 81-20',
          manufacturer: 'Wittur AG',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 650.00,
        oemPrice: 650.00,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['wittur', 'safety gear', 'progressive safety gear', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+progressive+safety+gear+1000kg+elevator+car+safety+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+progressive+safety+gear+1000kg+elevator+car+safety+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+progressive+safety+gear+1000kg+elevator+car+safety+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+progressive+safety+gear+1000kg+elevator+car+safety+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // GOVERNORS - EN 81 COMPLIANT
      {
        id: 'gov-oem-001',
        category: 'Governor',
        subcategory: 'Overspeed Governor',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-OG-2.5MPS',
        oemPartNumber: 'WT-OG-2.5MPS',
        compatibleWith: ['Otis OT-OG-2.5MPS', 'KONE KN-OG-2.5MPS', 'Schindler SC-OG-2.5MPS'],
        title: 'Wittur OEM Overspeed Governor 2.5 MPS - EN 81 Compliant',
        description: 'Direct OEM overspeed governor from Wittur. EN 81 compliant safety device. 2.5 MPS rated speed, critical safety component.',
        specifications: {
          type: 'Overspeed Governor',
          speed: '2.5 MPS',
          trippingSpeed: '115% of rated speed',
          application: 'Elevator Safety Device',
          standard: 'EN 81-20',
          ropeDiameter: '8mm',
          manufacturer: 'Wittur AG',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 450.00,
        oemPrice: 450.00,
        imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['wittur', 'governor', 'overspeed governor', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+overspeed+governor+2.5+MPS+elevator+safety+device+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+overspeed+governor+2.5+MPS+elevator+safety+device+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+overspeed+governor+2.5+MPS+elevator+safety+device+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+overspeed+governor+2.5+MPS+elevator+safety+device+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // BUFFERS - EN 81 COMPLIANT
      {
        id: 'buf-oem-001',
        category: 'Buffer',
        subcategory: 'Oil Buffer',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WT-OB-1000KG',
        oemPartNumber: 'WT-OB-1000KG',
        compatibleWith: ['Otis OT-OB-1000KG', 'KONE KN-OB-1000KG', 'Schindler SC-OB-1000KG'],
        title: 'Wittur OEM Oil Buffer 1000kg - EN 81 Compliant',
        description: 'Direct OEM oil buffer from Wittur. EN 81 compliant energy absorbing device. 1000kg capacity, oil-filled design.',
        specifications: {
          type: 'Oil Buffer',
          capacity: '1000kg',
          stroke: '670mm',
          application: 'Elevator Energy Absorption',
          standard: 'EN 81-20',
          manufacturer: 'Wittur AG',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 380.00,
        oemPrice: 380.00,
        imageUrl: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['wittur', 'buffer', 'oil buffer', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Wittur+OEM+oil+buffer+1000kg+elevator+energy+absorption+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wittur+OEM+oil+buffer+1000kg+elevator+energy+absorption+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Wittur+OEM+oil+buffer+1000kg+elevator+energy+absorption+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Wittur+OEM+oil+buffer+1000kg+elevator+energy+absorption+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // DOOR LOCKS - EN 81 COMPLIANT
      {
        id: 'dl-oem-001',
        category: 'Door Lock',
        subcategory: 'Car Door Lock',
        brand: 'Fermator',
        oemManufacturer: 'Fermator',
        partNumber: 'FM-CDL-1000KG',
        oemPartNumber: 'FM-CDL-1000KG',
        compatibleWith: ['Otis OT-CDL-1000KG', 'KONE KN-CDL-1000KG', 'Schindler SC-CDL-1000KG'],
        title: 'Fermator OEM Car Door Lock 1000kg - EN 81 Compliant',
        description: 'Direct OEM car door lock from Fermator. EN 81 compliant safety device. 1000kg capacity, mechanical interlock.',
        specifications: {
          type: 'Car Door Lock',
          capacity: '1000kg',
          operation: 'Mechanical Interlock',
          application: 'Elevator Door Safety',
          standard: 'EN 81-20',
          manufacturer: 'Fermator AB',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 120.00,
        oemPrice: 120.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['fermator', 'door lock', 'car door lock', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Fermator+OEM+car+door+lock+1000kg+elevator+door+safety+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Fermator+OEM+car+door+lock+1000kg+elevator+door+safety+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Fermator+OEM+car+door+lock+1000kg+elevator+door+safety+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Fermator+OEM+car+door+lock+1000kg+elevator+door+safety+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // EMERGENCY STOP - EN 81 COMPLIANT
      {
        id: 'es-oem-001',
        category: 'Emergency Stop',
        subcategory: 'Emergency Stop Button',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SM-ESB-24V',
        oemPartNumber: 'SM-ESB-24V',
        compatibleWith: ['Otis OT-ESB-24V', 'KONE KN-ESB-24V', 'Schindler SC-ESB-24V'],
        title: 'Schmersal OEM Emergency Stop Button 24V - EN 81 Compliant',
        description: 'Direct OEM emergency stop button from Schmersal. EN 81 compliant safety device. 24V operation, mushroom head design.',
        specifications: {
          type: 'Emergency Stop Button',
          voltage: '24V DC',
          contact: 'Normally Closed',
          protection: 'IP65',
          application: 'Elevator Emergency Stop',
          standard: 'EN 81-20',
          manufacturer: 'Schmersal GmbH',
          oemFor: ['Otis', 'KONE', 'Schindler', 'Mitsubishi']
        },
        usdPrice: 45.00,
        oemPrice: 45.00,
        imageUrl: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['schmersal', 'emergency stop', 'emergency stop button', 'elevator safety', 'en 81', 'oem'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=Schmersal+OEM+emergency+stop+button+24V+DC+elevator+safety+EN+81+compliant',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=Schmersal+OEM+emergency+stop+button+24V+DC+elevator+safety+EN+81+compliant',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=Schmersal+OEM+emergency+stop+button+24V+DC+elevator+safety+EN+81+compliant',
        amazonSearchUrl: 'https://www.amazon.com/s?k=Schmersal+OEM+emergency+stop+button+24V+DC+elevator+safety+EN+81+compliant',
        isOEM: true,
        isBranded: false
      },

      // MOTOR ROOM COMPONENTS - EN81-20/50
      // PCB Boards
      {
        id: 'pcb-board-001',
        category: 'Motor Room',
        subcategory: 'PCB Boards',
        brand: 'Step',
        oemManufacturer: 'Step Technology',
        partNumber: 'ST-PCB-MAIN-V2',
        oemPartNumber: 'ST-PCB-MAIN-V2',
        title: 'Step OEM Main Control PCB Board V2.0 - Direct from Manufacturer',
        description: 'High-quality main control PCB board for elevator control systems. Features advanced microcontrollers and safety circuits.',
        specifications: {
          voltage: '24V DC',
          processor: 'ARM Cortex-M4',
          memory: '512KB Flash, 128KB RAM',
          interfaces: ['CAN Bus', 'RS485', 'Ethernet', 'GPIO'],
          features: ['Real-time OS', 'Safety Monitoring', 'Fault Diagnostics'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Step Technology',
          oemManufacturer: 'Step Technology',
          oemPartNumber: 'ST-PCB-MAIN-V2',
          compatibleWith: ['Step 2000 Controller', 'Step 3000 Controller'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 450.00,
        oemPrice: 450.00,
        imageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['PCB', 'board', 'control', 'circuit', 'main'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+control+PCB+board+main',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+control+PCB+board+main',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+control+PCB+board+main',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+control+PCB+board+main',
        isOEM: true,
        isBranded: false
      },
      {
        id: 'pcb-board-002',
        category: 'Motor Room',
        subcategory: 'PCB Boards',
        brand: 'KONE',
        oemManufacturer: 'KONE Corporation',
        partNumber: 'KONE-PCB-MAIN-2024',
        oemPartNumber: 'KONE-PCB-MAIN-2024',
        title: 'KONE Main Control PCB Board 2024 - Genuine Branded',
        description: 'Genuine KONE branded main control PCB board with advanced safety features and diagnostics.',
        specifications: {
          voltage: '24V DC',
          processor: 'ARM Cortex-A9',
          memory: '1GB Flash, 256MB RAM',
          interfaces: ['CAN Bus', 'Profibus', 'Ethernet', 'USB'],
          features: ['Real-time OS', 'Advanced Diagnostics', 'Remote Monitoring'],
          compliance: 'EN 81-20/50',
          manufacturer: 'KONE Corporation',
          oemManufacturer: 'KONE Corporation',
          oemPartNumber: 'KONE-PCB-MAIN-2024',
          compatibleWith: ['KONE EcoDisc', 'KONE MonoSpace'],
          isOEM: false,
          isBranded: true
        },
        usdPrice: 850.00,
        oemPrice: 650.00,
        imageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['PCB', 'board', 'control', 'KONE', 'main'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=KONE+elevator+control+PCB+board',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=KONE+elevator+control+PCB+board',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=KONE+elevator+control+PCB+board',
        amazonSearchUrl: 'https://www.amazon.com/s?k=KONE+elevator+control+PCB+board',
        isOEM: false,
        isBranded: true
      },

      // EBOPS (Emergency Backup Power Systems)
      {
        id: 'ebops-001',
        category: 'Motor Room',
        subcategory: 'EBOPS',
        brand: 'Step',
        oemManufacturer: 'Step Technology',
        partNumber: 'ST-EBOPS-24V-200A',
        oemPartNumber: 'ST-EBOPS-24V-200A',
        title: 'Step OEM EBOPS 24V 200A Emergency Backup Power System - Direct from Manufacturer',
        description: 'Emergency backup power system for elevator safety operations during power outages.',
        specifications: {
          voltage: '24V DC',
          capacity: '200Ah',
          runtime: '4-6 hours',
          charging: 'Automatic float charging',
          features: ['Battery monitoring', 'Low voltage protection', 'Emergency lighting'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Step Technology',
          oemManufacturer: 'Step Technology',
          oemPartNumber: 'ST-EBOPS-24V-200A',
          compatibleWith: ['Step 2000 Controller', 'Step 3000 Controller'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 1200.00,
        oemPrice: 1200.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['EBOPS', 'emergency', 'backup', 'power', 'battery'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+emergency+backup+power+system',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+emergency+backup+power+system',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+emergency+backup+power+system',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+emergency+backup+power+system',
        isOEM: true,
        isBranded: false
      },

      // Inverters/VFDs
      {
        id: 'inverter-001',
        category: 'Motor Room',
        subcategory: 'Inverters/VFDs',
        brand: 'Torin',
        oemManufacturer: 'Torin Drive',
        partNumber: 'TOR-VFD-15HP-460V',
        oemPartNumber: 'TOR-VFD-15HP-460V',
        title: 'Torin OEM VFD Inverter 15HP 460V 3PH - Direct from Manufacturer',
        description: 'High-performance variable frequency drive for smooth elevator operation and energy efficiency.',
        specifications: {
          power: '15HP (11kW)',
          voltage: '460V AC',
          phases: '3-Phase',
          frequency: '0-60Hz',
          features: ['Smooth acceleration', 'Energy saving', 'EMC compliance'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Torin Drive',
          oemManufacturer: 'Torin Drive',
          oemPartNumber: 'TOR-VFD-15HP-460V',
          compatibleWith: ['Torin Traction Motors', 'General Traction Motors'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 1800.00,
        oemPrice: 1800.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['inverter', 'VFD', 'variable', 'frequency', 'drive'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+VFD+inverter+15HP+460V',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+VFD+inverter+15HP+460V',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+VFD+inverter+15HP+460V',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+VFD+inverter+15HP+460V',
        isOEM: true,
        isBranded: false
      },

      // Traction Sheaves
      {
        id: 'traction-sheave-001',
        category: 'Motor Room',
        subcategory: 'Traction Sheaves',
        brand: 'Torin',
        oemManufacturer: 'Torin Drive',
        partNumber: 'TOR-SHEAVE-600MM',
        oemPartNumber: 'TOR-SHEAVE-600MM',
        title: 'Torin OEM Traction Sheave 600mm Diameter - Direct from Manufacturer',
        description: 'High-precision traction sheave for smooth wire rope operation and optimal traction.',
        specifications: {
          diameter: '600mm',
          material: 'Cast Iron',
          grooves: '8 grooves',
          ropeDiameter: '8-12mm',
          features: ['Precision machined', 'Corrosion resistant', 'Balanced design'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Torin Drive',
          oemManufacturer: 'Torin Drive',
          oemPartNumber: 'TOR-SHEAVE-600MM',
          compatibleWith: ['Torin Traction Motors', 'General Traction Motors'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 850.00,
        oemPrice: 850.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['traction', 'sheave', 'pulley', 'groove', 'rope'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+traction+sheave+600mm',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+traction+sheave+600mm',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+traction+sheave+600mm',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+traction+sheave+600mm',
        isOEM: true,
        isBranded: false
      },

      // Hall Call Buttons
      {
        id: 'hall-call-button-001',
        category: 'Landing Components',
        subcategory: 'Hall Call Buttons',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SCH-HCB-24V-WHITE',
        oemPartNumber: 'SCH-HCB-24V-WHITE',
        title: 'Schmersal OEM Hall Call Button 24V White - Direct from Manufacturer',
        description: 'High-quality hall call button for elevator landing calls with LED indicators.',
        specifications: {
          voltage: '24V DC',
          color: 'White',
          features: ['LED indicator', 'Anti-vandal design', 'IP65 rating'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Schmersal',
          oemManufacturer: 'Schmersal',
          oemPartNumber: 'SCH-HCB-24V-WHITE',
          compatibleWith: ['Schmersal Controllers', 'General Controllers'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 85.00,
        oemPrice: 85.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['hall', 'call', 'button', 'landing', 'elevator'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+hall+call+button+24V',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+hall+call+button+24V',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+hall+call+button+24V',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+hall+call+button+24V',
        isOEM: true,
        isBranded: false
      },

      // Door Light Sensors
      {
        id: 'door-light-sensor-001',
        category: 'Car Components',
        subcategory: 'Door Sensors',
        brand: 'Schmersal',
        oemManufacturer: 'Schmersal',
        partNumber: 'SCH-DLS-24V-IP65',
        oemPartNumber: 'SCH-DLS-24V-IP65',
        title: 'Schmersal OEM Door Light Sensor 24V IP65 - Direct from Manufacturer',
        description: 'Infrared door light sensor for elevator safety with automatic door operation.',
        specifications: {
          voltage: '24V DC',
          sensor: 'Infrared',
          range: '2.5m',
          features: ['IP65 rating', 'Adjustable sensitivity', 'LED indicator'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Schmersal',
          oemManufacturer: 'Schmersal',
          oemPartNumber: 'SCH-DLS-24V-IP65',
          compatibleWith: ['Schmersal Door Operators', 'General Door Operators'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 120.00,
        oemPrice: 120.00,
        imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['door', 'light', 'sensor', 'infrared', 'safety'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+door+light+sensor+24V',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+door+light+sensor+24V',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+door+light+sensor+24V',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+door+light+sensor+24V',
        isOEM: true,
        isBranded: false
      },

      // Anti-Jump Guards
      {
        id: 'anti-jump-guard-001',
        category: 'Safety Devices',
        subcategory: 'Anti-Jump Guards',
        brand: 'Wittur',
        oemManufacturer: 'Wittur',
        partNumber: 'WIT-AJG-1000KG',
        oemPartNumber: 'WIT-AJG-1000KG',
        title: 'Wittur OEM Anti-Jump Guard 1000kg - Direct from Manufacturer',
        description: 'Safety anti-jump guard to prevent elevator car from jumping during operation.',
        specifications: {
          capacity: '1000kg',
          material: 'Steel',
          features: ['EN 81 compliant', 'Corrosion resistant', 'Easy installation'],
          compliance: 'EN 81-20/50',
          manufacturer: 'Wittur',
          oemManufacturer: 'Wittur',
          oemPartNumber: 'WIT-AJG-1000KG',
          compatibleWith: ['Wittur Car Frames', 'General Car Frames'],
          isOEM: true,
          isBranded: false
        },
        usdPrice: 180.00,
        oemPrice: 180.00,
        imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop&crop=center',
        searchTerms: ['anti', 'jump', 'guard', 'safety', 'elevator'],
        alibabaSearchUrl: 'https://www.alibaba.com/trade/search?SearchText=elevator+anti+jump+guard+safety',
        aliexpressSearchUrl: 'https://www.aliexpress.com/wholesale?SearchText=elevator+anti+jump+guard+safety',
        ebaySearchUrl: 'https://www.ebay.com/sch/i.html?_nkw=elevator+anti+jump+guard+safety',
        amazonSearchUrl: 'https://www.amazon.com/s?k=elevator+anti+jump+guard+safety',
        isOEM: true,
        isBranded: false
      }
    ];
  }

  searchParts(query: string): ElevatorPartSpec[] {
    const queryLower = query.toLowerCase();
    const allParts = this.getPartsDatabase();
    
    return allParts.filter(part => {
      // Check if query matches any search terms
      const matchesSearchTerms = part.searchTerms.some(term => 
        queryLower.includes(term.toLowerCase())
      );
      
      // Check if query matches part number
      const matchesPartNumber = part.partNumber.toLowerCase().includes(queryLower);
      
      // Check if query matches brand
      const matchesBrand = part.brand.toLowerCase().includes(queryLower);
      
      // Check if query matches OEM manufacturer
      const matchesOEM = part.oemManufacturer && part.oemManufacturer.toLowerCase().includes(queryLower);
      
      // Check if query matches category
      const matchesCategory = part.category.toLowerCase().includes(queryLower) || 
                             part.subcategory.toLowerCase().includes(queryLower);
      
      return matchesSearchTerms || matchesPartNumber || matchesBrand || matchesOEM || matchesCategory;
    }).sort((a, b) => {
      // Sort by cheapest available price (cheapest first)
      const aCheapest = a.oemPrice && a.oemPrice < a.usdPrice ? a.oemPrice : a.usdPrice;
      const bCheapest = b.oemPrice && b.oemPrice < b.usdPrice ? b.oemPrice : b.usdPrice;
      return aCheapest - bCheapest;
    });
  }

  getPartsBySource(parts: ElevatorPartSpec[], source: string): ElevatorPart[] {
    return parts.map(part => {
      let link: string;
      switch (source.toLowerCase()) {
        case 'alibaba':
          link = part.alibabaSearchUrl;
          break;
        case 'aliexpress':
          link = part.aliexpressSearchUrl;
          break;
        case 'ebay':
          link = part.ebaySearchUrl;
          break;
        case 'amazon':
          link = part.amazonSearchUrl;
          break;
        default:
          link = part.alibabaSearchUrl;
      }

      // Build 2-3 comparison entries across marketplaces
      const comparisonSources = ['Alibaba', 'AliExpress', 'eBay', 'Amazon']
        .filter(s => s.toLowerCase() !== source.toLowerCase())
        .slice(0, 3);
      const comparisons = comparisonSources.map(s => {
        const sLower = s.toLowerCase();
        const sLink = sLower === 'alibaba' ? part.alibabaSearchUrl
          : sLower === 'aliexpress' ? part.aliexpressSearchUrl
          : sLower === 'ebay' ? part.ebaySearchUrl
          : part.amazonSearchUrl;
        return {
          source: s,
          price: this.formatPrice(part.usdPrice, 'USD'),
          link: sLink,
        };
      });

      // Determine the cheapest price to display as main price
      const cheapestPrice = part.oemPrice && part.oemPrice < part.usdPrice ? part.oemPrice : part.usdPrice;
      const alternativePrice = part.oemPrice && part.oemPrice < part.usdPrice ? part.usdPrice : part.oemPrice;

      return {
        title: part.title,
        price: this.formatPrice(cheapestPrice, 'USD'),
        price_myr: this.formatPrice(cheapestPrice, 'MYR'),
        price_sgd: this.formatPrice(cheapestPrice, 'SGD'),
        link,
        brand: part.brand,
        part_number: part.partNumber,
        description: part.description,
        specifications: {
          ...part.specifications,
          oemManufacturer: part.oemManufacturer,
          oemPartNumber: part.oemPartNumber,
          compatibleWith: part.compatibleWith,
          isOEM: part.isOEM,
          isBranded: part.isBranded,
          oemPrice: alternativePrice ? this.formatPrice(alternativePrice, 'USD') : null
        },
        source,
        search_query: part.searchTerms[0] || part.category.toLowerCase(),
        comparisons,
      };
    });
  }
} 