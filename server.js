const express = require('express');
const axios = require('axios');
const session = require('express-session');
const cors = require('cors');
const querystring = require('querystring');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { 
    secure: process.env.NODE_ENV === 'production', // Set to true in production
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Pinterest OAuth Configuration
const PINTEREST_CONFIG = {
  appId: process.env.PINTEREST_APP_ID,
  appSecret: process.env.PINTEREST_APP_SECRET,
  redirectUri: process.env.PINTEREST_REDIRECT_URI || 'http://localhost:3000/auth/pinterest/callback',
  authUrl: 'https://www.pinterest.com/oauth/',
  apiBaseUrl: 'https://api.pinterest.com/v5'
};

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Initiate Pinterest OAuth
app.get('/auth/pinterest', (req, res) => {
  const authUrl = `${PINTEREST_CONFIG.authUrl}?` + querystring.stringify({
    client_id: PINTEREST_CONFIG.appId,
    redirect_uri: PINTEREST_CONFIG.redirectUri,
    response_type: 'code',
    scope: 'boards:read,pins:read,pins:write,user_accounts:read',
    state: Math.random().toString(36).substring(7)
  });
  
  res.redirect(authUrl);
});

// Pinterest OAuth Callback
app.get('/auth/pinterest/callback', async (req, res) => {
  const { code, state } = req.query;
  
  if (!code) {
    return res.status(400).json({ error: 'Authorization code not received' });
  }

  try {
    // Exchange code for access token
    const tokenResponse = await axios.post('https://api.pinterest.com/v5/oauth/token', {
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: PINTEREST_CONFIG.redirectUri
    }, {
      auth: {
        username: PINTEREST_CONFIG.appId,
        password: PINTEREST_CONFIG.appSecret
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    const { access_token, refresh_token, expires_in } = tokenResponse.data;
    
    // Store tokens in session
    req.session.pinterestTokens = {
      accessToken: access_token,
      refreshToken: refresh_token,
      expiresIn: expires_in,
      expiresAt: Date.now() + (expires_in * 1000)
    };

    res.redirect('/dashboard');
  } catch (error) {
    console.error('Token exchange error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to exchange authorization code for token' });
  }
});

// Dashboard - Protected route
app.get('/dashboard', (req, res) => {
  if (!req.session.pinterestTokens) {
    return res.redirect('/');
  }
  res.sendFile(__dirname + '/public/dashboard.html');
});

// Privacy Policy
app.get('/privacy', (req, res) => {
  res.sendFile(__dirname + '/public/privacy.html');
});

// Terms of Service
app.get('/terms', (req, res) => {
  res.sendFile(__dirname + '/public/terms.html');
});

// API Routes
app.get('/api/user', async (req, res) => {
  if (!req.session.pinterestTokens) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const response = await axios.get(`${PINTEREST_CONFIG.apiBaseUrl}/user_account`, {
      headers: {
        'Authorization': `Bearer ${req.session.pinterestTokens.accessToken}`
      }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('User API error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

app.get('/api/boards', async (req, res) => {
  if (!req.session.pinterestTokens) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const response = await axios.get(`${PINTEREST_CONFIG.apiBaseUrl}/boards`, {
      headers: {
        'Authorization': `Bearer ${req.session.pinterestTokens.accessToken}`
      },
      params: {
        page_size: 25
      }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Boards API error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch boards' });
  }
});

app.get('/api/pins/:boardId', async (req, res) => {
  if (!req.session.pinterestTokens) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const response = await axios.get(`${PINTEREST_CONFIG.apiBaseUrl}/boards/${req.params.boardId}/pins`, {
      headers: {
        'Authorization': `Bearer ${req.session.pinterestTokens.accessToken}`
      },
      params: {
        page_size: 25
      }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Pins API error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch pins' });
  }
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Pinterest App running on http://localhost:${PORT}`);
  console.log('Make sure to:');
  console.log('1. Create a Pinterest app at https://developers.pinterest.com/apps/');
  console.log('2. Set the redirect URI to: http://localhost:3000/auth/pinterest/callback');
  console.log('3. Copy your App ID and App Secret to the .env file');
}); 