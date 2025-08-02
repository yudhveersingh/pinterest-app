# Pinterest App - API Integration

A complete Pinterest API integration app that allows users to connect their Pinterest accounts, view boards, and manage pins through a beautiful web interface.

## Features

- 🔐 **OAuth 2.0 Authentication** - Secure Pinterest account connection
- 📊 **User Dashboard** - View profile information and account details
- 📋 **Boards Management** - Browse and view all your Pinterest boards
- 📌 **Pins Display** - View pins from selected boards with images and descriptions
- 🎨 **Modern UI** - Beautiful, responsive design with Pinterest branding
- 🔒 **Session Management** - Secure session handling and logout functionality

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Pinterest Developer Account

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd pinterest-app
npm install
```

### 2. Create a Pinterest App

1. Go to [Pinterest Developers](https://developers.pinterest.com/apps/)
2. Click "Create App"
3. Fill in the required information:
   - **App Name**: Your app name (e.g., "My Pinterest App")
   - **App Description**: Brief description of your app
   - **App Type**: Select "Web App"
   - **Redirect URIs**: `http://localhost:3000/auth/pinterest/callback`
   - **Privacy Policy URL**: `http://localhost:3000/privacy.html`
   - **Terms of Service URL**: `http://localhost:3000/terms.html`

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

2. Edit `.env` and add your Pinterest app credentials:
   ```env
   PINTEREST_APP_ID=your_pinterest_app_id_here
   PINTEREST_APP_SECRET=your_pinterest_app_secret_here
   PINTEREST_REDIRECT_URI=http://localhost:3000/auth/pinterest/callback
   PORT=3000
   SESSION_SECRET=your_session_secret_here
   ```

### 4. Start the Application

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Pinterest App Requirements

### Required Information for Pinterest App Approval

When creating your Pinterest app, you'll need to provide:

1. **App Name**: A unique name for your application
2. **App Description**: Clear description of what your app does
3. **App Type**: Web App (for this implementation)
4. **Redirect URIs**: 
   - Development: `http://localhost:3000/auth/pinterest/callback`
   - Production: `https://yourdomain.com/auth/pinterest/callback`
5. **Privacy Policy URL**: Must be publicly accessible
6. **Terms of Service URL**: Must be publicly accessible
7. **App Icon**: 1024x1024 PNG image
8. **App Category**: Select appropriate category
9. **Contact Email**: Your contact email for Pinterest support

### OAuth Scopes Requested

The app requests the following Pinterest API scopes:
- `boards:read` - Read user's boards
- `pins:read` - Read user's pins
- `pins:write` - Create and update pins
- `user_accounts:read` - Read user account information

## API Endpoints

### Authentication
- `GET /auth/pinterest` - Initiate Pinterest OAuth
- `GET /auth/pinterest/callback` - OAuth callback handler
- `GET /logout` - Logout and clear session

### API Routes
- `GET /api/user` - Get authenticated user information
- `GET /api/boards` - Get user's Pinterest boards
- `GET /api/pins/:boardId` - Get pins from a specific board

### Static Pages
- `GET /` - Main landing page
- `GET /dashboard` - User dashboard (protected)
- `GET /privacy.html` - Privacy policy
- `GET /terms.html` - Terms of service

## Project Structure

```
pinterest-app/
├── server.js              # Main Express server
├── package.json           # Dependencies and scripts
├── env.example           # Environment variables template
├── README.md             # This file
└── public/               # Static files
    ├── index.html        # Landing page
    ├── dashboard.html    # User dashboard
    ├── privacy.html      # Privacy policy
    └── terms.html        # Terms of service
```

## Security Features

- **OAuth 2.0**: Secure authentication flow
- **Session Management**: Encrypted session storage
- **HTTPS Ready**: Configured for secure connections
- **Input Validation**: Server-side validation
- **Error Handling**: Comprehensive error management

## Production Deployment

### Environment Variables for Production

```env
PINTEREST_APP_ID=your_production_app_id
PINTEREST_APP_SECRET=your_production_app_secret
PINTEREST_REDIRECT_URI=https://yourdomain.com/auth/pinterest/callback
PORT=3000
SESSION_SECRET=your_secure_session_secret
NODE_ENV=production
```

### Update Pinterest App Settings

1. Update your Pinterest app's redirect URI to your production domain
2. Update privacy policy and terms of service URLs
3. Ensure your domain has SSL certificate (HTTPS)
4. Set secure session cookies in production

## Troubleshooting

### Common Issues

1. **"Invalid redirect URI" error**
   - Ensure the redirect URI in your Pinterest app matches exactly
   - Check for trailing slashes or protocol mismatches

2. **"App not approved" error**
   - Make sure your Pinterest app is approved for the requested scopes
   - Verify privacy policy and terms of service URLs are accessible

3. **Session not persisting**
   - Check if cookies are enabled in your browser
   - Verify SESSION_SECRET is set in environment variables

4. **API rate limiting**
   - Pinterest has rate limits on API calls
   - Implement proper error handling and retry logic

## Development

### Adding New Features

1. **New API Endpoints**: Add routes in `server.js`
2. **Frontend Changes**: Modify files in `public/` directory
3. **Styling**: Update CSS in the HTML files or create separate stylesheets

### Testing

```bash
# Test the application
npm start
# Open http://localhost:3000 in your browser
# Try connecting with Pinterest
```

## Support

For issues related to:
- **Pinterest API**: Check [Pinterest Developer Documentation](https://developers.pinterest.com/docs/)
- **App Approval**: Contact Pinterest Developer Support
- **This Application**: Check the troubleshooting section above

## License

MIT License - feel free to use this code for your own projects.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Note**: This app is for educational and development purposes. For production use, ensure you comply with Pinterest's developer guidelines and terms of service. 