# WarmReach AI – Personalized Cold Outreach Generator

WarmReach AI is a mobile-first SaaS application designed to help sales professionals, recruiters, and founders generate high-converting, deeply personalized outreach messages. By analyzing LinkedIn profiles or company websites, the AI crafts messages that feel human, concise, and professional.

## Features

- **Mobile-First Design**: Optimized for outreach on the go.
- **AI Research Engine**: Extracts context from public URLs to fuel personalization.
- **Multi-Channel Output**: Generates Email, LinkedIn DMs, and Follow-ups.
- **Personalization Score**: Visual indicator of how tailored your message is.
- **Smart History**: Save and revisit past prospects easily.
- **Pro Subscriptions**: Integrated with Stripe for premium features.

## Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, Lucide Icons
- **Backend**: Next.js App Router (Node.js)
- **AI**: OpenAI GPT-4o
- **Database**: SQLite with Prisma ORM
- **Auth**: NextAuth.js (Google Provider)
- **Payments**: Stripe

## Prerequisites

- Node.js 18.x or later
- npm or yarn
- OpenAI API Key
- Google OAuth Credentials (for Auth)
- Stripe Account (for Payments)

## Installation

1. Clone the repository:
    git clone https://github.com/your-repo/warmreach-ai.git
    cd warmreach-ai

2. Install dependencies:
    npm install

3. Configure environment variables:
    cp .env.example .env
    # Fill in your OPENAI_API_KEY, GOOGLE_CLIENT_ID, etc.

4. Initialize the database:
    npx prisma db push
    npx prisma generate

5. Run the development server:
    npm run dev

6. Access the app:
    Open `http://localhost:3000` in your browser (use Mobile Inspector mode).

## Environment Variables Configuration

- `DATABASE_URL`: The SQLite connection string (default: `file:./dev.db`).
- `NEXTAUTH_SECRET`: A random string for session encryption.
- `OPENAI_API_KEY`: Your secret key from OpenAI dashboard.
- `GOOGLE_CLIENT_ID` / `SECRET`: Obtain from Google Cloud Console.
- `STRIPE_SECRET_KEY`: Your Stripe secret key.

## Project Structure

- `app/`: Next.js App Router pages and API endpoints.
- `components/`: Reusable UI components (MobileNav, ResultCard).
- `lib/`: Core logic (AI prompt engineering, Scraper, Prisma client).
- `prisma/`: Database schema definition.
- `public/`: Static assets.

## Troubleshooting

- **Scraping Blocked**: Some sites (like LinkedIn) block standard HTTP requests. For production, consider using a specialized scraping proxy.
- **Database Locked**: If using SQLite in a serverless environment, ensure your hosting provider supports persistent storage or switch to PostgreSQL.
- **Session Issues**: Ensure `NEXTAUTH_URL` matches your deployment domain.
