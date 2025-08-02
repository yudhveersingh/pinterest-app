# Pinterest App Creation Guide

This guide will walk you through creating a Pinterest app and getting it approved for API access.

## Step 1: Create Pinterest Developer Account

1. Go to [Pinterest Developers](https://developers.pinterest.com/)
2. Click "Get Started" or "Sign Up"
3. Sign in with your Pinterest account
4. Complete the developer registration process

## Step 2: Create Your App

1. Navigate to [Pinterest Apps](https://developers.pinterest.com/apps/)
2. Click "Create App"
3. Fill in the required information:

### Basic App Information
- **App Name**: Choose a unique, descriptive name (e.g., "My Pinterest Dashboard")
- **App Description**: Clear description of what your app does
- **App Type**: Select "Web App"
- **App Category**: Choose the most appropriate category
- **Contact Email**: Your email for Pinterest support communications

### App Icon
- Upload a 1024x1024 PNG image
- Should represent your app clearly
- Follow Pinterest's design guidelines

## Step 3: Configure OAuth Settings

### Redirect URIs
Add the following redirect URIs:

**For Development:**
```
http://localhost:3000/auth/pinterest/callback
```

**For Production (when ready):**
```
https://yourdomain.com/auth/pinterest/callback
```

### Required URLs
- **Privacy Policy URL**: `http://localhost:3000/privacy.html`
- **Terms of Service URL**: `http://localhost:3000/terms.html`

## Step 4: Request API Permissions

### Required Scopes
Request the following OAuth scopes:

1. **`boards:read`** - Read user's boards
   - Required for displaying user's Pinterest boards
   - Allows access to board names, descriptions, and metadata

2. **`pins:read`** - Read user's pins
   - Required for displaying pins from boards
   - Allows access to pin images, titles, and descriptions

3. **`pins:write`** - Create and update pins
   - Required for creating new pins
   - Allows posting content to Pinterest

4. **`user_accounts:read`** - Read user account information
   - Required for displaying user profile information
   - Allows access to username, full name, and profile details

### Scope Descriptions for Pinterest Review
When requesting scopes, provide clear explanations:

- **`boards:read`**: "Display user's Pinterest boards in our dashboard interface"
- **`pins:read`**: "Show user's pins from selected boards with images and descriptions"
- **`pins:write`**: "Allow users to create new pins through our application"
- **`user_accounts:read`**: "Display user's profile information and account details"

## Step 5: App Review Process

### What Pinterest Reviews
1. **App Purpose**: Clear, legitimate use case
2. **User Experience**: Good UX and follows Pinterest guidelines
3. **Privacy Policy**: Comprehensive and accessible
4. **Terms of Service**: Clear and fair terms
5. **Security**: Proper OAuth implementation
6. **Content Policy**: Follows Pinterest's content guidelines

### Tips for Approval
1. **Be Specific**: Clearly describe what your app does
2. **Follow Guidelines**: Read Pinterest's developer guidelines thoroughly
3. **Test Thoroughly**: Ensure your app works correctly
4. **Provide Documentation**: Clear documentation helps reviewers
5. **Respond Promptly**: Address any feedback quickly

## Step 6: Get Your App Credentials

After approval, you'll receive:

### App ID
- A unique identifier for your app
- Used in OAuth requests
- Example: `1234567890123456789`

### App Secret
- Keep this secure and private
- Used for server-side authentication
- Never expose in client-side code

## Step 7: Configure Your Application

### Environment Variables
Add these to your `.env` file:

```env
PINTEREST_APP_ID=your_app_id_here
PINTEREST_APP_SECRET=your_app_secret_here
PINTEREST_REDIRECT_URI=http://localhost:3000/auth/pinterest/callback
SESSION_SECRET=your_session_secret_here
```

### Update URLs for Production
When deploying to production:

1. Update redirect URI in Pinterest app settings
2. Update privacy policy and terms URLs
3. Ensure HTTPS is enabled
4. Update environment variables

## Step 8: Testing Your App

### Development Testing
1. Start your application: `npm start`
2. Open `http://localhost:3000`
3. Click "Connect with Pinterest"
4. Complete OAuth flow
5. Test all features

### Common Issues
1. **Invalid Redirect URI**: Ensure exact match in Pinterest settings
2. **App Not Approved**: Wait for review or check requirements
3. **Scope Issues**: Ensure requested scopes match approved scopes
4. **Rate Limiting**: Implement proper error handling

## Step 9: Production Deployment

### Before Going Live
1. **Domain Setup**: Secure domain with SSL certificate
2. **Update URLs**: Change all URLs to production domain
3. **Environment Variables**: Update for production
4. **Testing**: Thoroughly test in production environment
5. **Monitoring**: Set up error monitoring and logging

### Production Checklist
- [ ] HTTPS enabled
- [ ] Production redirect URI configured
- [ ] Privacy policy and terms accessible
- [ ] Error handling implemented
- [ ] Rate limiting handled
- [ ] Security headers configured
- [ ] Monitoring set up

## Pinterest Developer Guidelines

### Content Policy
- No spam or misleading content
- Respect copyright and intellectual property
- Follow Pinterest's community guidelines
- No automated posting without user consent

### Technical Requirements
- Implement OAuth 2.0 correctly
- Handle errors gracefully
- Respect rate limits
- Secure token storage
- HTTPS for all communications

### User Experience
- Clear value proposition
- Intuitive interface
- Proper error messages
- Loading states
- Mobile responsiveness

## Support and Resources

### Pinterest Developer Resources
- [Developer Documentation](https://developers.pinterest.com/docs/)
- [API Reference](https://developers.pinterest.com/docs/api/v5/)
- [Developer Community](https://developers.pinterest.com/community/)
- [Support Contact](https://developers.pinterest.com/support/)

### Best Practices
1. **Start Small**: Request minimal scopes initially
2. **Test Thoroughly**: Test all features before submission
3. **Document Everything**: Clear documentation helps reviewers
4. **Follow Guidelines**: Adhere to Pinterest's policies
5. **Be Patient**: Review process can take time
6. **Maintain Security**: Keep credentials secure

## Troubleshooting

### App Not Approved
- Review Pinterest's feedback carefully
- Address all concerns raised
- Ensure compliance with guidelines
- Resubmit with improvements

### OAuth Issues
- Check redirect URI configuration
- Verify app credentials
- Ensure proper scope requests
- Test with different browsers

### API Errors
- Check rate limits
- Verify authentication
- Review API documentation
- Implement proper error handling

---

**Remember**: Pinterest's approval process ensures quality and security for all users. Take time to create a well-designed, compliant application that provides genuine value to Pinterest users. 