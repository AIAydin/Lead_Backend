# CampaignHub

Open-source marketing campaign management platform for email, social media, and multi-channel campaigns.

## Features

- Multi-channel campaign management (Email, Social Media, Content)
- Email campaign builder with templates
- Social media scheduling and publishing (LinkedIn, Instagram, Twitter, Facebook)
- Contact and audience management with segmentation
- Real-time analytics and reporting
- Integration with popular platforms (Resend, HubSpot, Slack, Zapier)
- Team collaboration with role-based access
- RESTful API with key-based authentication
- Self-hostable with Docker support

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives with shadcn/ui patterns
- **Charts**: Recharts
- **Email**: Resend API
- **Deployment**: Docker, Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-org/campaignhub.git
cd campaignhub
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/campaignhub"
AUTH_SECRET="your-secret-key"
AUTH_URL="http://localhost:3000"
```

4. Set up the database:

```bash
npx prisma migrate dev
npx prisma db seed
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Deployment

```bash
docker-compose up -d
```

This starts:
- CampaignHub app on port 3000
- PostgreSQL on port 5432
- Redis on port 6379

## Project Structure

```
campaignhub/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # Authentication pages
│   │   ├── (dashboard)/      # Dashboard pages
│   │   └── api/              # API routes
│   ├── components/
│   │   ├── ui/               # Base UI components
│   │   ├── layout/           # Layout components
│   │   ├── dashboard/        # Dashboard components
│   │   ├── campaigns/        # Campaign components
│   │   ├── email/            # Email components
│   │   ├── social/           # Social media components
│   │   ├── contacts/         # Contact components
│   │   ├── analytics/        # Analytics components
│   │   ├── settings/         # Settings components
│   │   └── shared/           # Shared components
│   ├── lib/
│   │   ├── db/               # Database client
│   │   ├── auth/             # Authentication utilities
│   │   ├── utils/            # Utility functions
│   │   ├── validations/      # Zod schemas
│   │   └── services/         # Business logic services
│   │       ├── email/        # Email service
│   │       ├── social/       # Social media services
│   │       └── analytics/    # Analytics service
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript types
│   └── config/               # App configuration
├── public/                   # Static assets
├── docker-compose.yml        # Docker configuration
├── Dockerfile               # Production build
└── package.json
```

## API Reference

### Authentication

All API requests require an API key in the Authorization header:

```
Authorization: Bearer YOUR_API_KEY
```

### Endpoints

#### Campaigns

- `GET /api/campaigns` - List all campaigns
- `POST /api/campaigns` - Create a campaign
- `GET /api/campaigns/:id` - Get campaign details
- `PATCH /api/campaigns/:id` - Update a campaign
- `DELETE /api/campaigns/:id` - Delete a campaign

#### Contacts

- `GET /api/contacts` - List all contacts
- `POST /api/contacts` - Create a contact
- `GET /api/contacts/:id` - Get contact details
- `PATCH /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact

#### Analytics

- `GET /api/analytics` - Get analytics overview
- `GET /api/analytics/campaigns/:id` - Get campaign analytics

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `AUTH_SECRET` | NextAuth.js secret | Yes |
| `AUTH_URL` | Application URL | Yes |
| `RESEND_API_KEY` | Resend API key for emails | No |
| `LINKEDIN_CLIENT_ID` | LinkedIn OAuth client ID | No |
| `LINKEDIN_CLIENT_SECRET` | LinkedIn OAuth secret | No |
| `META_APP_ID` | Meta (Facebook/Instagram) App ID | No |
| `META_APP_SECRET` | Meta App Secret | No |
| `TWITTER_API_KEY` | Twitter/X API key | No |
| `TWITTER_API_SECRET` | Twitter/X API secret | No |

## Development

### Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
npm run test         # Run tests
npm run db:push      # Push schema to database
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

### Adding a New Integration

1. Add the platform to `src/config/index.ts`
2. Create a client in `src/lib/services/social/`
3. Add OAuth flow in `src/app/api/integrations/[platform]/`
4. Add UI in `src/app/(dashboard)/integrations/`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- Documentation: [docs.campaignhub.com](https://docs.campaignhub.com)
- Issues: [GitHub Issues](https://github.com/your-org/campaignhub/issues)
- Discussions: [GitHub Discussions](https://github.com/your-org/campaignhub/discussions)
