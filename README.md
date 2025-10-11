# Cruise Ship Management System

A comprehensive full-stack web application for managing cruise ship operations, built with Next.js 14, Firebase, and Tailwind CSS.

## 🚢 Project Overview

This system provides a complete solution for cruise ship operations management with role-based access for:

- **Voyagers (Passengers)**: Order catering/stationery items and book facilities
- **Admin**: Manage inventory and user registrations
- **Manager**: View all bookings and operations
- **Head-Cook**: Manage catering orders
- **Supervisor**: Manage stationery orders

## � Project Structure

Required files & folders (short):

```
SeaSuite/
- app/            # Next.js routes, layout.tsx, page.tsx
- components/     # UI and feature components (includes components/ui/fa-ship.tsx)
- lib/            # firebase.ts, firestore.ts, auth.ts, logger.ts, utils.ts
- contexts/       # auth-context.tsx, i18n-context.tsx
- hooks/          # use-mobile.ts, use-toast.ts
- public/         # static assets
- styles/         # globals.css
- types/          # index.ts
- .env.example
- FIREBASE_SETUP.md
- package.json
```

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
   git clone <https://github.com/AbhiDevLab/SeaSuite.git>
   cd SeaSuite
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

   Homepage:
   <img width="1348" height="571" alt="image" src="https://github.com/user-attachments/assets/e59db8e2-d559-4d61-b8b8-1c0821c2974a" />
   Admin Dashboard:
   <img width="1311" height="768" alt="image" src="https://github.com/user-attachments/assets/8e10176e-e38a-4ada-80c0-39d2159399bf" />
   Supervisor Dashboard:
   <img width="1338" height="588" alt="image" src="https://github.com/user-attachments/assets/e7de40f7-e4f7-4f3d-8695-b649b51301ba" />
   Manager Dashboard:
   <img width="1339" height="629" alt="image" src="https://github.com/user-attachments/assets/0e579af8-fee1-4a34-9b31-4966b8074800" />
   Head-Cook Dashboard:
   <img width="1353" height="602" alt="image" src="https://github.com/user-attachments/assets/c075cf5d-a813-4f87-b162-523d5d3070b4" />
   Voyager Dashboard:
   <img width="1247" height="737" alt="image" src="https://github.com/user-attachments/assets/e6f84c53-c2ea-4cff-bf6e-8587e28f3411" />


## 🔐 Authentication & Authorization

The system uses Firebase Authentication with role-based access control:

- Users either sign up with email/password or with Google Account and select their role
- Protected routes ensure users can only access authorized pages
- Firebase Security Rules enforce data access policies at the database level
- Context API manages authentication state across the application

**Available Roles:**

- `voyager`: Passengers who can order and book services
- `admin`: System administrators with full access
- `manager`: View-only access to all bookings
- `head-cook`: Manage catering orders
- `supervisor`: Manage stationery orders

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


**Development**: Pretty console logs
**Production**: Structured JSON logs for aggregation services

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

## 🔧 Development

### Code Standards

- **ESLint**: Linting for code quality
- **Prettier**: Code formatting (recommended)
- **TypeScript**: Strict mode enabled
- **Naming Conventions**: kebab-case for files, PascalCase for components
- **Component Structure**: One component per file
- **Import Order**: React → Third-party → Local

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

- Abhi Tiwari - Initial Work

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Firebase team for the backend infrastructure
- shadcn for the beautiful UI components
- Vercel for hosting and deployment platform
