# NOVIX AI — Starter website

A responsive Next.js starter interface for an AI video creation platform.

## Run locally
1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Important
This is a working frontend prototype, not a live AI video generator yet. The Generate button intentionally displays a demo notice. To generate real videos, add a server-side integration with a video provider (for example Google Veo through an eligible API, or another provider), secure API keys in environment variables, job status polling/webhooks, and file storage. Never put secret API keys in browser code.

## Deploy free
Push this project to a GitHub repository and import it into Vercel. The free hosting tier can host the frontend subject to its current limits. Real video generation may incur provider charges even when the website hosting is free.
