# AI Image Studio - Full Stack SaaS Application

A complete Full Stack AI SaaS application built with Next.js, MongoDB, Express, and React that allows users to generate AI images using ClipDrop API with a credit-based system and Stripe payment integration.

## Features

### 🎨 AI Image Generation
- Text-to-image generation using ClipDrop API
- High-quality AI-generated images
- Prompt suggestions and examples
- Image download functionality
- Generation history tracking

### 🔐 User Authentication
- Secure user registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes and API endpoints

### 💳 Credit System
- Credit-based image generation
- Multiple credit packages (Starter, Pro, Enterprise)
- Real-time credit balance tracking
- Detailed transaction history
- Usage analytics and statistics

### 💰 Payment Integration
- Stripe payment gateway integration
- Secure checkout sessions
- Webhook handling for payment verification
- Multiple pricing tiers
- Payment success/cancel pages

### 📊 Dashboard & Analytics
- Professional dashboard interface
- Credit usage statistics
- Image generation history
- Transaction management
- Responsive design

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI components
- **Geist Font** - Typography

### Backend
- **Next.js API Routes** - Server-side API
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Integrations
- **ClipDrop API** - AI image generation
- **Stripe** - Payment processing
- **Vercel Analytics** - Usage tracking

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB database
- ClipDrop API key
- Stripe account

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd ai-saas-app
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Fill in your environment variables:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Secret key for JWT tokens
   - `CLIPDROP_API_KEY` - Your ClipDrop API key
   - `STRIPE_SECRET_KEY` - Your Stripe secret key
   - `STRIPE_WEBHOOK_SECRET` - Your Stripe webhook secret
   - Other Stripe configuration variables

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Setting up Stripe

1. Create a Stripe account and get your API keys
2. Create products and prices in Stripe Dashboard
3. Set up webhook endpoint: `your-domain.com/api/payments/webhook`
4. Configure webhook to listen for `checkout.session.completed` events

### Setting up ClipDrop

1. Sign up for ClipDrop API at [clipdrop.co](https://clipdrop.co)
2. Get your API key from the dashboard
3. Add it to your environment variables

## Project Structure

\`\`\`
├── app/
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── credits/        # Credit management
│   │   ├── generate-image/ # Image generation
│   │   ├── images/         # Image history
│   │   └── payments/       # Payment processing
│   ├── payment/            # Payment pages
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── auth/               # Authentication components
│   ├── dashboard/          # Dashboard components
│   ├── layout/             # Layout components
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── auth-context.tsx    # Auth context provider
│   ├── clipdrop.ts         # ClipDrop API client
│   ├── mongodb.ts          # Database connection
│   ├── stripe.ts           # Stripe configuration
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Utility functions
└── README.md
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/user/profile` - Get user profile

### Image Generation
- `POST /api/generate-image` - Generate AI image
- `GET /api/images/history` - Get user's image history

### Credits
- `GET /api/credits/balance` - Get credit balance
- `GET /api/credits/transactions` - Get transaction history
- `GET /api/credits/stats` - Get usage statistics
- `POST /api/credits/add` - Add credits (internal)

### Payments
- `POST /api/payments/create-checkout` - Create Stripe checkout
- `POST /api/payments/webhook` - Handle Stripe webhooks
- `POST /api/payments/verify-session` - Verify payment session

## Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Database
MONGODB_URI=mongodb://localhost:27017/ai-saas

# Authentication
JWT_SECRET=your-super-secret-jwt-key-here

# ClipDrop API
CLIPDROP_API_KEY=your-clipdrop-api-key-here

# Stripe
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key-here
STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable-key-here
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret-here
STRIPE_STARTER_PRICE_ID=price_your-starter-price-id
STRIPE_PRO_PRICE_ID=price_your-pro-price-id
STRIPE_ENTERPRISE_PRICE_ID=price_your-enterprise-price-id

# App Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
