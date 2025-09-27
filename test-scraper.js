const { RealisticElevatorPartsScraper } = require('./src/lib/realisticScraper.ts');

async function testScraper() {
  console.log('Testing RealisticElevatorPartsScraper...');
  
  const scraper = new RealisticElevatorPartsScraper();
  
  try {
    const results = await scraper.scrapeAllSources('wire rope');
    console.log('Results:', JSON.stringify(results, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

testScraper(); 