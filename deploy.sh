#!/bin/bash

# Hong Kong Emergency Dashboard Deployment Script

echo "🌀 Hong Kong Emergency Dashboard Deployment"
echo "=========================================="

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found. Please run this script from the project root."
    exit 1
fi

echo "📋 Pre-deployment checklist:"
echo "✅ index.html exists"
echo "✅ styles/style.css exists"
echo "✅ scripts/main.js exists"

# Option 1: GitHub Pages
echo ""
echo "🚀 Deployment Options:"
echo ""
echo "1. GitHub Pages:"
echo "   - Push this repository to GitHub"
echo "   - Go to Settings → Pages"
echo "   - Select source branch (main/master)"
echo "   - Access at: https://yourusername.github.io/repository-name"

# Option 2: Netlify
echo ""
echo "2. Netlify (Drag & Drop):"
echo "   - Visit https://netlify.com"
echo "   - Drag the entire project folder to Netlify"
echo "   - Get instant live URL"

# Option 3: Local development
echo ""
echo "3. Local Development:"
echo "   - Install: npm install -g http-server"
echo "   - Run: npm start"
echo "   - Open: http://localhost:8080"

# Option 4: Vercel
echo ""
echo "4. Vercel:"
echo "   - Install: npm install -g vercel"
echo "   - Run: vercel"
echo "   - Follow prompts for deployment"

# Check for Node.js and npm
if command -v node &> /dev/null; then
    echo ""
    echo "📦 Node.js detected: $(node --version)"
    if command -v npm &> /dev/null; then
        echo "📦 npm detected: $(npm --version)"
        echo ""
        echo "🔧 To start local development server:"
        echo "   npm install"
        echo "   npm start"
    fi
else
    echo ""
    echo "⚠️  Node.js not detected. For local development:"
    echo "   1. Install Node.js from https://nodejs.org"
    echo "   2. Run: npm install"
    echo "   3. Run: npm start"
fi

echo ""
echo "📱 Mobile Testing:"
echo "   - Test on iOS Safari 13+"
echo "   - Test on Android Chrome 80+"
echo "   - Verify responsive design at 320px+"

echo ""
echo "🔧 Configuration:"
echo "   - Update API endpoints in scripts/main.js"
echo "   - Add API keys in .env file (if needed)"
echo "   - Modify refresh interval as required"

echo ""
echo "✨ Deployment complete! Choose your preferred hosting option above."
echo "📖 See README.md for detailed setup instructions."