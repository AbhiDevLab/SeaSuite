# Deployment Guide

This guide covers deploying the Cruise Ship Management System to Vercel.

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Firebase project configured (see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md))

## Deployment Steps

### 1. Push to GitHub

\`\`\`bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Cruise Ship Management System"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/cruise-ship-management.git
git branch -M main
git push -u origin main
\`\`\`

### 2. Deploy to Vercel

#### Option A: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   - Click "Environment Variables"
   - Add each variable from your `.env.local`:
     \`\`\`
     NEXT_PUBLIC_FIREBASE_API_KEY
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
     NEXT_PUBLIC_FIREBASE_PROJECT_ID
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
     NEXT_PUBLIC_FIREBASE_APP_ID
     \`\`\`

6. Click "Deploy"

#### Option B: Using Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? cruise-ship-management
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
vercel env add NEXT_PUBLIC_FIREBASE_APP_ID

# Deploy to production
vercel --prod
\`\`\`

### 3. Configure Firebase for Production

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Authentication** > **Settings** > **Authorized domains**
4. Add your Vercel deployment URL:
   - Example: `cruise-ship-management.vercel.app`
   - Example: `cruise-ship-management-git-main-yourname.vercel.app`

### 4. Verify Deployment

1. Visit your Vercel deployment URL
2. Test sign up functionality
3. Test sign in functionality
4. Verify all features work correctly
5. Check Vercel logs for any errors

## Continuous Deployment

Vercel automatically deploys when you push to GitHub:

\`\`\`bash
# Make changes to your code
git add .
git commit -m "Update feature X"
git push origin main

# Vercel will automatically deploy the changes
\`\`\`

## Environment Management

### Development
- Use `.env.local` for local development
- Never commit this file to Git

### Production
- Set environment variables in Vercel Dashboard
- Go to Project Settings > Environment Variables
- Add/edit variables as needed

### Preview Deployments
- Every pull request gets a preview deployment
- Preview deployments use production environment variables
- Test features before merging to main

## Performance Optimization

### 1. Enable Vercel Analytics

\`\`\`bash
# Already included in package.json
npm install @vercel/analytics
\`\`\`

Add to `app/layout.tsx`:
\`\`\`typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
\`\`\`

### 2. Enable Vercel Speed Insights

\`\`\`bash
npm install @vercel/speed-insights
\`\`\`

### 3. Configure Caching

The `vercel.json` file includes optimized caching headers.

### 4. Monitor Performance

- Check Vercel Analytics dashboard
- Monitor Firebase usage
- Review Vercel function logs
- Set up error tracking (Sentry, LogRocket)

## Security Considerations

### 1. Environment Variables
- Never expose Firebase API keys in client code
- Use `NEXT_PUBLIC_` prefix only for client-side variables
- Rotate keys if compromised

### 2. Firebase Security Rules
- Review and test security rules regularly
- Use the Firebase Rules Playground
- Monitor Firestore usage for suspicious activity

### 3. HTTPS
- Vercel provides automatic HTTPS
- Ensure all API calls use HTTPS
- Set secure headers (already configured in `vercel.json`)

### 4. Rate Limiting
- Implement rate limiting for API routes
- Use Firebase App Check for additional security
- Monitor for abuse in Vercel logs

## Monitoring and Logging

### Vercel Logs
\`\`\`bash
# View real-time logs
vercel logs

# View logs for specific deployment
vercel logs [deployment-url]
\`\`\`

### Firebase Monitoring
1. Go to Firebase Console
2. Check **Authentication** for user activity
3. Check **Firestore** for database operations
4. Review **Usage and billing**

### Error Tracking

Consider integrating:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Datadog** for comprehensive monitoring

## Scaling Considerations

### Database
- Firebase Firestore scales automatically
- Monitor read/write operations
- Optimize queries for performance
- Use indexes for complex queries

### Serverless Functions
- Vercel functions scale automatically
- Monitor function execution time
- Optimize cold starts
- Use edge functions for better performance

### CDN
- Static assets served via Vercel Edge Network
- Images optimized automatically with Next.js Image
- Global distribution for low latency

## Troubleshooting

### Build Failures
\`\`\`bash
# Check build logs in Vercel dashboard
# Common issues:
# - Missing environment variables
# - TypeScript errors
# - Dependency issues

# Test build locally
npm run build
\`\`\`

### Runtime Errors
\`\`\`bash
# Check Vercel function logs
vercel logs --follow

# Check browser console
# Check Firebase Console for auth/database errors
\`\`\`

### Performance Issues
- Use Vercel Analytics to identify slow pages
- Check Firebase usage for bottlenecks
- Optimize images and assets
- Review and optimize database queries

## Rollback

If deployment has issues:

\`\`\`bash
# List deployments
vercel ls

# Promote a previous deployment to production
vercel promote [deployment-url]
\`\`\`

Or use Vercel Dashboard:
1. Go to Deployments
2. Find working deployment
3. Click "Promote to Production"

## Custom Domain (Optional)

1. Go to Vercel Dashboard > Project Settings > Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Add domain to Firebase authorized domains

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
