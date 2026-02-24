# API Setup Guide for Socio Pulse

## Instagram API Integration

### Step 1: Create Facebook Developer Account
1. Go to https://developers.facebook.com/
2. Create a Facebook Developer account
3. Create a new app and select "Consumer" or "Business" type

### Step 2: Get Instagram Basic Display API Access
1. In your Facebook app dashboard, go to "Products"
2. Add "Instagram Basic Display" product
3. Configure OAuth redirect URIs
4. Get your App ID and App Secret

### Step 3: Required Credentials
- **Instagram App ID**: Your Instagram app identifier
- **Instagram App Secret**: Your app secret key
- **Redirect URI**: Your website's callback URL (e.g., https://yoursite.com/auth/callback)

### Step 4: API Endpoints
- **User Media**: `https://graph.instagram.com/{user-id}/media`
- **Media Details**: `https://graph.instagram.com/{media-id}`
- **User Profile**: `https://graph.instagram.com/{user-id}`

## Twitter API Integration

### Step 1: Create Twitter Developer Account
1. Go to https://developer.twitter.com/
2. Apply for a developer account
3. Create a new app in the developer portal

### Step 2: Get Twitter API Keys
- **API Key**: Your Twitter API key
- **API Secret Key**: Your API secret
- **Bearer Token**: For app-only authentication
- **Access Token & Secret**: For user authentication

### Step 3: API Endpoints
- **Search Tweets**: `https://api.twitter.com/2/tweets/search/recent`
- **User Timeline**: `https://api.twitter.com/2/users/{id}/tweets`
- **Trending Topics**: `https://api.twitter.com/1.1/trends/place.json`

## YouTube API Integration

### Step 1: Google Cloud Console
1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Enable YouTube Data API v3

### Step 2: Get YouTube API Key
- **API Key**: Your YouTube Data API key
- **OAuth 2.0 Credentials**: For user-specific data

### Step 3: API Endpoints
- **Search Videos**: `https://www.googleapis.com/youtube/v3/search`
- **Video Details**: `https://www.googleapis.com/youtube/v3/videos`
- **Comments**: `https://www.googleapis.com/youtube/v3/commentThreads`

## Environment Variables Setup

Create a `.env` file in your project root:

```env
# Instagram API
INSTAGRAM_APP_ID=your_instagram_app_id
INSTAGRAM_APP_SECRET=your_instagram_app_secret
INSTAGRAM_REDIRECT_URI=https://yoursite.com/auth/callback

# Twitter API
TWITTER_API_KEY=your_twitter_api_key
TWITTER_API_SECRET=your_twitter_api_secret
TWITTER_BEARER_TOKEN=your_twitter_bearer_token

# YouTube API
YOUTUBE_API_KEY=your_youtube_api_key

# General
NODE_ENV=development
PORT=3000
```

## Security Notes
- Never commit API keys to version control
- Use environment variables for all sensitive data
- Implement rate limiting to avoid API quota exhaustion
- Add proper error handling for API failures
- Consider using a backend proxy to hide API keys from frontend
