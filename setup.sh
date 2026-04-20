#!/bin/bash

# Dashboard Energia Setup Script

echo "🚀 Dashboard Energia Setup"
echo "=========================="
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

echo "✅ Docker found"

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker Compose found"
echo ""

# Create backend .env if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend/.env..."
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env"
fi

echo ""
echo "🐳 Starting Docker Compose..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to start..."
sleep 10

echo ""
echo "✅ Setup complete!"
echo ""
echo "📊 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:5000/api"
echo "   Database: localhost:5432"
echo ""
echo "📝 Database Credentials:"
echo "   User: dashboard_user"
echo "   Password: dashboard_password"
echo "   Database: dashboard_energia"
echo ""
echo "🛑 To stop the application, run: docker-compose down"
