# Elevator Parts Search Tool

A comprehensive web application for searching elevator and lift parts across multiple e-commerce platforms including Alibaba, AliExpress, eBay, and Amazon. Built with Next.js, TypeScript, and Supabase.

## Features

### 🔍 Multi-Source Search
- **Alibaba**: Industrial parts and components
- **AliExpress**: Consumer and small business parts
- **eBay**: Used and new parts marketplace
- **Amazon**: Wide variety of elevator components

### 📊 Advanced Search Capabilities
- Search by part name, serial number, or brand
- Filter results by source platform
- Sort by price, date, title, or source
- Brand-specific filtering
- Real-time search with caching

### 💾 Data Management
- Automatic result caching in Supabase
- Search history tracking
- Popular searches analytics
- Source statistics and insights

### 🎨 Modern UI/UX
- Responsive design for all devices
- Dark theme with professional styling
- Loading states and error handling
- Advanced filtering and sorting options

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Web Scraping**: Puppeteer
- **Deployment**: Vercel (recommended)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd elevator-price-tool
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from the project settings
3. Update the `supabaseClient.ts` file with your credentials:

```typescript
const SUPABASE_URL = 'your-supabase-url'
const SUPABASE_ANON_KEY = 'your-supabase-anon-key'
```

### 4. Set Up Database

1. Go to your Supabase project's SQL editor
2. Run the contents of `database-setup.sql` to create the necessary tables and indexes

### 5. Environment Variables (Optional)

Create a `.env.local` file for additional configuration:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## API Endpoints

### Search API
- `GET /api/search?query=<search_term>&source=<platform>&cache=<true|false>`
- `POST /api/search` - Batch search multiple queries

### Parts API
- `GET /api/parts?action=popular` - Get popular searches
- `GET /api/parts?action=search&query=<term>` - Search cached results
- `GET /api/parts?action=brand&brand=<brand_name>` - Get parts by brand
- `GET /api/parts?action=source&source=<platform>` - Get parts by source
- `GET /api/parts?action=history&query=<term>` - Get search history

## Usage Examples

### Basic Search
Search for "Otis brake coil" across all platforms:
```
GET /api/search?query=Otis%20brake%20coil
```

### Source-Specific Search
Search only on Alibaba:
```
GET /api/search?query=elevator%20motor&source=alibaba
```

### Cached Results
Get cached results without fresh scraping:
```
GET /api/parts?action=search&query=KONE%20sensor
```

## Database Schema

### elevator_parts Table
- `id`: UUID primary key
- `title`: Part title/name
- `price`: Price as text
- `link`: Product URL
- `source`: Platform name (Alibaba, AliExpress, etc.)
- `brand`: Brand name (optional)
- `part_number`: Part number (optional)
- `description`: Part description (optional)
- `image_url`: Product image URL (optional)
- `search_query`: Original search term
- `created_at`: Timestamp

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Important Notes

### Web Scraping Considerations
- The application uses Puppeteer for web scraping
- Some websites may block automated requests
- Consider implementing rate limiting and user agent rotation
- Respect robots.txt and website terms of service

### Legal Compliance
- Ensure compliance with target websites' terms of service
- Implement appropriate rate limiting
- Consider using official APIs where available

### Performance Optimization
- Results are cached in Supabase for faster subsequent searches
- Implement pagination for large result sets
- Consider using CDN for static assets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or create an issue in the repository.
