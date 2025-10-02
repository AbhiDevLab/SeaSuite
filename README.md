# Cruise Ship Management System

A comprehensive full-stack web application for managing cruise ship operations, built with Next.js 14, Firebase, and Tailwind CSS.

## 🚢 Project Overview

This system provides a complete solution for cruise ship operations management with role-based access for:
- **Voyagers (Passengers)**: Order catering/stationery items and book facilities
- **Admin**: Manage inventory and user registrations
- **Manager**: View all bookings and operations
- **Head-Cook**: Manage catering orders
- **Supervisor**: Manage stationery orders

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend**: Next.js API Routes (Serverless Functions)
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication
- **Logging**: Custom structured logging system with production support
- **Deployment**: Vercel (with automatic CI/CD)
- **Analytics**: Vercel Analytics (optional)

## 📋 Features

### Voyager Features
- **Catering Orders**: Snacks, food, beverages with shopping cart
- **Stationery Orders**: Gifts, chocolates, books with shopping cart
- **Movie Tickets**: Interactive seat selection and booking
- **Beauty Salon**: Appointment scheduling with service selection
- **Fitness Center**: Equipment reservation and session booking
- **Party Hall**: Event space booking with customization options

### Admin Features
- **Item Management**: Add/Edit/Delete catering and stationery items
- **Inventory Control**: Manage menu items and pricing
- **User Management**: View and manage user registrations
- **System Configuration**: Control application settings

### Manager Features
- **Comprehensive Dashboard**: View all bookings across facilities
- **Movie Bookings**: Monitor ticket sales and seat occupancy
- **Salon Appointments**: Track beauty salon schedules
- **Fitness Sessions**: View fitness center utilization
- **Party Hall Events**: Manage event bookings

### Head-Cook Features
- **Order Management**: View all catering orders in real-time
- **Status Updates**: Track orders from pending → preparing → ready → delivered
- **Order Details**: View complete order information and customer details

### Supervisor Features
- **Stationery Orders**: View all stationery orders
- **Quality Control**: Inspect items before delivery
- **Status Tracking**: Manage order workflow (pending → inspected → ready → delivered)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager
- Firebase account
- Git

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd cruise-ship-management
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   pnpm install
   \`\`\`

3. **Set up Firebase**
   - Follow the detailed guide in [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
   - Create a Firebase project
   - Enable Authentication (Email/Password)
   - Create Firestore database
   - Configure security rules

4. **Configure environment variables**
   \`\`\`bash
   # Copy the example file
   cp .env.example .env.local
   
   # Edit .env.local with your Firebase credentials
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

\`\`\`
cruise-ship-management/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── signin/
│   │   └── signup/
│   ├── dashboard/                # Role-based dashboards
│   │   ├── voyager/
│   │   ├── admin/
│   │   ├── manager/
│   │   ├── head-cook/
│   │   └── supervisor/
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   ├── admin/                    # Admin-specific components
│   ├── voyager/                  # Voyager-specific components
│   ├── manager/                  # Manager-specific components
│   ├── head-cook/                # Head-cook-specific components
│   ├── supervisor/               # Supervisor-specific components
│   └── protected-route.tsx       # Route protection HOC
├── contexts/                     # React contexts
│   └── auth-context.tsx          # Authentication context
├── lib/                          # Utility libraries
│   ├── firebase.ts               # Firebase configuration
│   ├── logger.ts                 # Logging utility
│   └── utils.ts                  # Helper functions
├── types/                        # TypeScript type definitions
│   └── index.ts
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── vercel.json                   # Vercel deployment config
├── FIREBASE_SETUP.md             # Firebase setup guide
├── DEPLOYMENT.md                 # Deployment guide
├── TEST_CASES.md                 # Test cases documentation
└── README.md                     # This file
\`\`\`

## 🔐 Authentication & Authorization

The system uses Firebase Authentication with role-based access control:
- Users sign up with email/password and select their role
- Protected routes ensure users can only access authorized pages
- Firebase Security Rules enforce data access policies at the database level
- Context API manages authentication state across the application

**Available Roles:**
- `voyager`: Passengers who can order and book services
- `admin`: System administrators with full access
- `manager`: View-only access to all bookings
- `head-cook`: Manage catering orders
- `supervisor`: Manage stationery orders

## 📊 Database Schema

### Firestore Collections:

**users**
\`\`\`typescript
{
  uid: string
  email: string
  role: 'voyager' | 'admin' | 'manager' | 'head-cook' | 'supervisor'
  createdAt: timestamp
}
\`\`\`

**cateringMenu**
\`\`\`typescript
{
  id: string
  name: string
  category: 'snacks' | 'food' | 'beverages'
  price: number
  description: string
  available: boolean
}
\`\`\`

**stationeryMenu**
\`\`\`typescript
{
  id: string
  name: string
  category: 'gifts' | 'chocolates' | 'books'
  price: number
  description: string
  available: boolean
}
\`\`\`

**cateringOrders**
\`\`\`typescript
{
  id: string
  userId: string
  items: Array<{ itemId, name, quantity, price }>
  total: number
  status: 'pending' | 'preparing' | 'ready' | 'delivered'
  createdAt: timestamp
}
\`\`\`

**movieBookings**, **salonBookings**, **fitnessBookings**, **partyHallBookings**
- Similar structure with booking-specific fields
- See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for security rules

## 📝 Logging

All significant actions are logged with structured data:

**Logged Events:**
- User authentication (sign in/sign up/sign out)
- Order placements (catering and stationery)
- Booking creations (all facility types)
- Item management (add/edit/delete)
- Status updates (order and booking workflows)
- Security events (unauthorized access attempts)
- Performance metrics (page load times, API response times)

**Log Format:**
\`\`\`typescript
{
  timestamp: ISO8601,
  level: 'info' | 'warn' | 'error' | 'debug',
  message: string,
  userId?: string,
  action?: string,
  metadata?: object
}
\`\`\`

**Development**: Pretty console logs
**Production**: Structured JSON logs for aggregation services

## 🚀 Deployment

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/cruise-ship-management)

### Manual Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions including:
- GitHub integration
- Environment variable configuration
- Firebase production setup
- Custom domain configuration
- Monitoring and logging setup

**Quick Steps:**
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy
5. Add Vercel URL to Firebase authorized domains

## ⚡ Optimizations

### Code Level
- **TypeScript**: Full type safety across the application
- **React Best Practices**: Hooks, component composition, memoization
- **Efficient Re-renders**: Proper state management and React.memo usage
- **Code Splitting**: Dynamic imports for large components
- **Tree Shaking**: Unused code eliminated in production builds

### Architecture Level
- **Serverless Functions**: Auto-scaling with Vercel Functions
- **Firebase Firestore**: Real-time data sync with offline support
- **Client-side Caching**: React state and SWR for data fetching
- **Modular Architecture**: Separation of concerns, reusable components
- **Edge Network**: Static assets served via Vercel Edge CDN

### Performance
- **Static Generation**: Pre-rendered pages for faster loads
- **Image Optimization**: Next.js Image component with automatic optimization
- **Font Optimization**: Geist font with variable font support
- **Bundle Optimization**: Minimized JavaScript bundles
- **Lazy Loading**: Components loaded on-demand
- **Prefetching**: Next.js automatic link prefetching

### Database Optimization
- **Indexed Queries**: Firestore indexes for complex queries
- **Batch Operations**: Reduced read/write operations
- **Security Rules**: Server-side validation and authorization
- **Real-time Listeners**: Efficient data synchronization

### Security
- **HTTPS Only**: Enforced via Vercel
- **Security Headers**: XSS, clickjacking, MIME-sniffing protection
- **Environment Variables**: Secrets never exposed in client code
- **Firebase Security Rules**: Row-level security for all data
- **Input Validation**: Client and server-side validation
- **Rate Limiting**: Protection against abuse (configurable)

## 🧪 Testing

See [TEST_CASES.md](./TEST_CASES.md) for comprehensive test scenarios covering:
- Authentication flows
- Order placement workflows
- Booking systems
- Admin operations
- Role-based access control
- Error handling
- Edge cases

**Test Categories:**
- Unit tests (component logic)
- Integration tests (user flows)
- Security tests (authorization)
- Performance tests (load times)

## 📈 Monitoring

### Vercel Dashboard
- Real-time deployment status
- Function execution logs
- Performance metrics
- Error tracking

### Firebase Console
- Authentication activity
- Database operations
- Usage statistics
- Security rule violations

### Recommended Tools
- **Vercel Analytics**: User behavior and performance
- **Sentry**: Error tracking and debugging
- **LogRocket**: Session replay and monitoring
- **Datadog**: Comprehensive application monitoring

## 🔧 Development

### Code Standards
- **ESLint**: Linting for code quality
- **Prettier**: Code formatting (recommended)
- **TypeScript**: Strict mode enabled
- **Naming Conventions**: kebab-case for files, PascalCase for components
- **Component Structure**: One component per file
- **Import Order**: React → Third-party → Local

### Git Workflow
\`\`\`bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature description"

# Push and create pull request
git push origin feature/your-feature-name
\`\`\`

### Commit Message Convention
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Test additions or changes
- `chore:` Build process or auxiliary tool changes

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Update documentation
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Documentation
- [Firebase Setup Guide](./FIREBASE_SETUP.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Test Cases](./TEST_CASES.md)

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)

### Getting Help
- Open an issue on GitHub
- Check existing issues for solutions
- Review documentation files
- Contact the development team

## 🎯 Roadmap

Future enhancements:
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Payment integration (Stripe)
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Loyalty program
- [ ] Review and rating system
- [ ] Admin reports and exports

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Firebase team for the backend infrastructure
- shadcn for the beautiful UI components
- Vercel for hosting and deployment platform
