#!/bin/bash

# Best Burger Teramat Viral - Development Server Launcher

echo "🍔 Starting Best Burger Teramat Viral Development Environment"
echo "============================================================"

# Check if .NET is installed
if ! command -v dotnet &> /dev/null; then
    echo "❌ .NET SDK not found. Please install .NET 8 SDK"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js"
    exit 1
fi

echo "📋 Instructions:"
echo "1. Run 'cd backend && dotnet run' in one terminal"
echo "2. Run 'cd frontend && npm start' in another terminal"
echo "3. Backend will be at: http://localhost:5000"
echo "4. Frontend will be at: http://localhost:3000"
echo ""
echo "🔧 Backend API Endpoints:"
echo "   GET  /api/health              - Health check"
echo "   POST /api/analysis            - Analyze roads"
echo "   GET  /api/analysis/cities     - Get available cities"
echo "   GET  /api/analysis/road-types - Get available road types"
echo "   GET  /api/data/geojson        - Get GeoJSON data for map"
echo ""
echo "🚀 To test manually:"
echo "   Backend health: curl http://localhost:5000/api/health"
echo "   Analysis: curl -X POST -H 'Content-Type: application/json' -d '{}' http://localhost:5000/api/analysis"