#!/bin/bash

echo "🎯 Pinterest App Setup"
echo "====================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed (version: $(node --version))"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm is installed (version: $(npm --version))"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Please edit the .env file and add your Pinterest app credentials:"
    echo "   - PINTEREST_APP_ID"
    echo "   - PINTEREST_APP_SECRET"
    echo "   - SESSION_SECRET"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Create a Pinterest app at https://developers.pinterest.com/apps/"
echo "2. Set the redirect URI to: http://localhost:3000/auth/pinterest/callback"
echo "3. Add your App ID and App Secret to the .env file"
echo "4. Run 'npm start' to start the application"
echo "5. Open http://localhost:3000 in your browser"
echo ""
echo "📚 For detailed instructions, see README.md" 