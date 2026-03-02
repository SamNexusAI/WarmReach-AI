import axios from 'axios';
import * as cheerio from 'cheerio';

export interface ScrapedData {
  title: string;
  description: string;
  companyName?: string;
}

export async function scrapeUrl(url: string): Promise<ScrapedData> {
  try {
    // Add protocol if missing
    const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
    
    // We use a simple Axios call. Note: In production, for LinkedIn, 
    // you would need a proxy or a specialized LinkedIn scraping API 
    // because LinkedIn blocks standard scrapers.
    const response = await axios.get(formattedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 5000
    });

    const $ = cheerio.load(response.data);
    
    const title = $('title').text() || $('meta[property="og:title"]').attr('content') || '';
    const description = $('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || '';
    
    return {
      title: title.trim(),
      description: description.trim(),
      companyName: title.split('|')[1]?.trim() || title.split('-')[1]?.trim() || ''
    };
  } catch (error) {
    console.error('Scraping error:', error);
    return { title: '', description: '' };
  }
}
