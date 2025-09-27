#!/bin/bash

echo "🚀 Deploying Elevator Parts Search Tool to Production..."

# Build the application
echo "📦 Building application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🎯 Your application is ready for deployment!"
    echo ""
    echo "📋 Deployment Options:"
    echo "1. Vercel (Recommended):"
    echo "   - Install Vercel CLI: npm i -g vercel"
    echo "   - Run: vercel --prod"
    echo ""
    echo "2. Netlify:"
    echo "   - Install Netlify CLI: npm i -g netlify-cli"
    echo "   - Run: netlify deploy --prod"
    echo ""
    echo "3. Railway:"
    echo "   - Install Railway CLI: npm i -g @railway/cli"
    echo "   - Run: railway up"
    echo ""
    echo "🔧 Environment Variables to set:"
    echo "- NEXT_PUBLIC_SUPABASE_URL=your_supabase_url"
    echo "- NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key"
    echo ""
    echo "✅ Your elevator parts search tool is production-ready!"
else
    echo "❌ Build failed! Please check the errors above."
    exit 1
fi 