#!/bin/bash

# HealthBot Application Deployment Script
# This script automates the deployment process

echo "🚀 Starting HealthBot Application Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    print_error "Firebase CLI is not installed. Please install it first:"
    echo "npm install -g firebase-tools"
    exit 1
fi

print_success "Firebase CLI found"

# Check if user is logged in
if ! firebase projects:list &> /dev/null; then
    print_warning "Not logged in to Firebase. Please login first:"
    firebase login
fi

print_success "Firebase authentication verified"

# Deploy Firestore rules
print_status "Deploying Firestore security rules..."
if firebase deploy --only firestore:rules; then
    print_success "Firestore rules deployed successfully"
else
    print_error "Failed to deploy Firestore rules"
    exit 1
fi

# Deploy Storage rules
print_status "Deploying Storage security rules..."
if firebase deploy --only storage; then
    print_success "Storage rules deployed successfully"
else
    print_error "Failed to deploy Storage rules"
    exit 1
fi

# Deploy the entire application
print_status "Deploying the application..."
if firebase deploy; then
    print_success "Application deployed successfully!"
    echo ""
    echo "🎉 Your HealthBot application is now live!"
    echo "🌐 URL: https://conversational-ai-e5b2d.web.app"
    echo ""
    echo "📋 Next steps:"
    echo "1. Visit the admin page to populate sample data"
    echo "2. Test the application features"
    echo "3. Set up monitoring and alerts"
    echo ""
    echo "🔗 Admin Page: https://conversational-ai-e5b2d.web.app/admin.html"
else
    print_error "Failed to deploy application"
    exit 1
fi

print_success "Deployment completed successfully!" 