const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Instagram API Configuration
const INSTAGRAM_APP_ID = process.env.INSTAGRAM_APP_ID;
const INSTAGRAM_APP_SECRET = process.env.INSTAGRAM_APP_SECRET;
const INSTAGRAM_REDIRECT_URI = process.env.INSTAGRAM_REDIRECT_URI;

// Twitter API Configuration
const TWITTER_BEARER_TOKEN = process.env.TWITTER_BEARER_TOKEN;

// YouTube API Configuration
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// Instagram API Routes
app.get('/api/instagram/auth', (req, res) => {
    const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_APP_ID}&redirect_uri=${INSTAGRAM_REDIRECT_URI}&scope=user_profile,user_media&response_type=code`;
    res.json({ authUrl });
});

app.post('/api/instagram/token', async (req, res) => {
    try {
        const { code } = req.body;
        const response = await axios.post('https://api.instagram.com/oauth/access_token', {
            client_id: INSTAGRAM_APP_ID,
            client_secret: INSTAGRAM_APP_SECRET,
            grant_type: 'authorization_code',
            redirect_uri: INSTAGRAM_REDIRECT_URI,
            code: code
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.get('/api/instagram/media/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const { accessToken } = req.query;
        
        const response = await axios.get(`https://graph.instagram.com/${userId}/media`, {
            params: {
                fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count',
                access_token: accessToken
            }
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Twitter API Routes
app.get('/api/twitter/search', async (req, res) => {
    try {
        const { query, max_results = 10 } = req.query;
        
        const response = await axios.get('https://api.twitter.com/2/tweets/search/recent', {
            headers: {
                'Authorization': `Bearer ${TWITTER_BEARER_TOKEN}`
            },
            params: {
                query: query,
                max_results: max_results,
                'tweet.fields': 'created_at,public_metrics,context_annotations,entities'
            }
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.get('/api/twitter/trends', async (req, res) => {
    try {
        const { woeid = 1 } = req.query; // Worldwide trends by default
        
        const response = await axios.get('https://api.twitter.com/1.1/trends/place.json', {
            headers: {
                'Authorization': `Bearer ${TWITTER_BEARER_TOKEN}`
            },
            params: {
                id: woeid
            }
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// YouTube API Routes
app.get('/api/youtube/search', async (req, res) => {
    try {
        const { query, maxResults = 10 } = req.query;
        
        const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
                part: 'snippet',
                q: query,
                maxResults: maxResults,
                type: 'video',
                key: YOUTUBE_API_KEY
            }
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.get('/api/youtube/video/:videoId', async (req, res) => {
    try {
        const { videoId } = req.params;
        
        const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
            params: {
                part: 'snippet,statistics,contentDetails',
                id: videoId,
                key: YOUTUBE_API_KEY
            }
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Sentiment Analysis Route (using a simple sentiment analysis service)
app.post('/api/sentiment/analyze', async (req, res) => {
    try {
        const { text } = req.body;
        
        // Simple sentiment analysis (you can replace with a more sophisticated service)
        const sentiment = analyzeSentiment(text);
        
        res.json({
            text: text,
            sentiment: sentiment.sentiment,
            confidence: sentiment.confidence,
            positive: sentiment.positive,
            negative: sentiment.negative,
            neutral: sentiment.neutral
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Simple sentiment analysis function
function analyzeSentiment(text) {
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'best', 'awesome', 'perfect', 'brilliant'];
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'worst', 'disappointing', 'sucks', 'ugly', 'stupid', 'annoying'];
    
    const words = text.toLowerCase().split(/\s+/);
    let positive = 0;
    let negative = 0;
    
    words.forEach(word => {
        if (positiveWords.includes(word)) positive++;
        if (negativeWords.includes(word)) negative++;
    });
    
    const total = positive + negative;
    let sentiment = 'neutral';
    let confidence = 0.5;
    
    if (total > 0) {
        if (positive > negative) {
            sentiment = 'positive';
            confidence = positive / total;
        } else if (negative > positive) {
            sentiment = 'negative';
            confidence = negative / total;
        }
    }
    
    return {
        sentiment,
        confidence,
        positive: positive / words.length,
        negative: negative / words.length,
        neutral: 1 - (positive + negative) / words.length
    };
}

// Dashboard data aggregation
app.get('/api/dashboard/data', async (req, res) => {
    try {
        const { topic = 'movies', timeRange = '1h' } = req.query;
        
        // This would typically aggregate data from multiple APIs
        // For now, we'll return mock data that simulates real API responses
        const mockData = {
            totalMentions: Math.floor(Math.random() * 1000000) + 500000,
            sentimentScore: Math.floor(Math.random() * 40) + 60, // 60-100%
            engagementRate: (Math.random() * 5 + 2).toFixed(1), // 2-7%
            trendingTopics: [
                `#${topic}Trending1`,
                `#${topic}Trending2`,
                `#${topic}Trending3`
            ],
            platformBreakdown: {
                instagram: Math.floor(Math.random() * 40) + 30,
                twitter: Math.floor(Math.random() * 30) + 25,
                youtube: Math.floor(Math.random() * 20) + 15,
                facebook: Math.floor(Math.random() * 15) + 10
            },
            sentimentTrend: generateSentimentTrend(),
            engagementTrend: generateEngagementTrend()
        };
        
        res.json(mockData);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

function generateSentimentTrend() {
    const hours = 24;
    const trend = [];
    for (let i = 0; i < hours; i++) {
        trend.push({
            hour: i,
            positive: Math.floor(Math.random() * 30) + 50,
            negative: Math.floor(Math.random() * 20) + 10,
            neutral: Math.floor(Math.random() * 20) + 20
        });
    }
    return trend;
}

function generateEngagementTrend() {
    const hours = 24;
    const trend = [];
    for (let i = 0; i < hours; i++) {
        trend.push({
            hour: i,
            likes: Math.floor(Math.random() * 1000) + 500,
            comments: Math.floor(Math.random() * 100) + 50,
            shares: Math.floor(Math.random() * 200) + 100
        });
    }
    return trend;
}

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Socio Pulse API server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
});
