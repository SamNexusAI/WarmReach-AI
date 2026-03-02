import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { scrapeUrl } from '@/lib/scraper';
import { generateOutreach } from '@/lib/openai';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { url, name, company, goal } = await req.json();

    // 1. Scrape metadata
    const scrapedData = await scrapeUrl(url);
    
    // 2. Combine data for AI
    const researchContext = `
      URL Title: ${scrapedData.title}
      URL Description: ${scrapedData.description}
      Provided Name: ${name || 'N/A'}
      Provided Company: ${company || scrapedData.companyName || 'N/A'}
    `;

    // 3. Generate with OpenAI
    const aiOutput = await generateOutreach({
      name: name || scrapedData.title.split(' ')[0],
      company: company || scrapedData.companyName,
      context: researchContext,
      goal: goal
    });

    // 4. Save to Database
    const saved = await prisma.generation.create({
      data: {
        userId: session.user.id,
        prospectName: name || '',
        prospectCompany: company || scrapedData.companyName || '',
        prospectUrl: url,
        goal: goal,
        icebreaker: aiOutput.icebreaker,
        emailBody: aiOutput.emailBody,
        linkedInMsg: aiOutput.linkedInMsg,
        followUp: aiOutput.followUp,
        subjectLines: JSON.stringify(aiOutput.subjectLines),
        score: aiOutput.personalizationScore,
      },
    });

    return NextResponse.json({
      ...aiOutput,
      id: saved.id
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
