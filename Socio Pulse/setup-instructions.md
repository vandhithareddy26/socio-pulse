# Socio Pulse API Setup Instructions

## Quick Start Guide

### 1. Install Node.js
- Download and install Node.js from https://nodejs.org/
- Make sure you have Node.js version 14 or higher

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
1. Copy `env-template.txt` to `.env`
2. Fill in your API keys (see API setup guide below)

### 4. Start the API Server
```bash
npm start
```

### 5. Open the Website
- Open `index.html` in your browser
- The website will automatically connect to the API if running

## API Keys Setup

### Instagram API
1. Go to https://developers.facebook.com/
2. Create a new app
3. Add "Instagram Basic Display" product
4. Get your App ID and App Secret
5. Add to `.env` file

### Twitter API
1. Go to https://developer.twitter.com/
2. Apply for developer account
3. Create a new app
4. Get your API keys and Bearer Token
5. Add to `.env` file

### YouTube API
1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable YouTube Data API v3
4. Create credentials (API Key)
5. Add to `.env` file

## Testing the API

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Test Dashboard Data
```bash
curl "http://localhost:3000/api/dashboard/data?topic=movies&timeRange=1h"
```

### Test Instagram Search
```bash
curl "http://localhost:3000/api/instagram/search?query=movies"
```

### Test Twitter Search
```bash
curl "http://localhost:3000/api/twitter/search?query=movies&max_results=10"
```

## Features

### Real-time Data
- Instagram posts and media
- Twitter tweets and trends
- YouTube videos and comments
- Sentiment analysis
- Engagement metrics

### Dashboard Integration
- Live data updates
- Topic filtering
- Time range selection
- Real-time metrics

### API Endpoints
- `/api/instagram/*` - Instagram data
- `/api/twitter/*` - Twitter data
- `/api/youtube/*` - YouTube data
- `/api/sentiment/*` - Sentiment analysis
- `/api/dashboard/*` - Dashboard data

## Troubleshooting

### API Not Connecting
- Check if the server is running on port 3000
- Verify your API keys are correct
- Check browser console for errors

### CORS Issues
- Make sure the API server is running
- Check that the frontend is served from a web server (not file://)

### Rate Limiting
- Instagram: 200 requests per hour per user
- Twitter: 300 requests per 15 minutes
- YouTube: 10,000 requests per day

## Security Notes
- Never commit API keys to version control
- Use environment variables for all sensitive data
- Implement proper error handling
- Add rate limiting to prevent API quota exhaustion
