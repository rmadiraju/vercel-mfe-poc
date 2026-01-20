# Vercel Microfrontend POC

A monorepo setup for microfrontend architecture using Next.js, Turborepo, and Vercel.

## Project Structure

This monorepo contains 4 Next.js applications:

- **Shell** (`apps/shell`) - Main host application (Port 3000)
- **Payments UI** (`apps/payments`) - Payments microfrontend (Port 3001)
- **Profile UI** (`apps/profile`) - Profile microfrontend (Port 3002)
- **Offers UI** (`apps/offers`) - Offers microfrontend (Port 3003)

## Prerequisites

- Node.js 18+ 
- npm 9+

## Getting Started

### Installation

Install all dependencies:

```bash
npm install
```

### Development

Run all apps in development mode:

```bash
npm run dev
```

This will start all 4 Next.js applications simultaneously using Turborepo.

To run a specific app:

```bash
cd apps/shell && npm run dev
cd apps/payments && npm run dev
cd apps/profile && npm run dev
cd apps/offers && npm run dev
```

### Build

Build all apps:

```bash
npm run build
```

Build a specific app:

```bash
turbo build --filter=shell
turbo build --filter=payments
turbo build --filter=profile
turbo build --filter=offers
```

### Lint

Lint all apps:

```bash
npm run lint
```

## Deployment to Vercel

### Option 1: Deploy Each App Separately

1. Connect your repository to Vercel
2. For each app, create a new Vercel project:
   - Go to Vercel Dashboard
   - Click "Add New Project"
   - Select the repository
   - Configure the project:
     - **Root Directory**: Set to the app directory (e.g., `apps/shell`)
     - **Framework Preset**: Next.js
     - **Build Command**: `cd ../.. && turbo build --filter=shell` (adjust for each app)
     - **Output Directory**: `.next`
     - **Install Command**: `cd ../.. && npm install`

### Option 2: Use Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy each app:
   ```bash
   cd apps/shell
   vercel
   # Follow the prompts and select the appropriate settings
   ```

3. Repeat for each app (payments, profile, offers)

### Option 3: Use vercel.json (Already Configured)

Each app already has a `vercel.json` file configured. You can deploy using:

```bash
cd apps/shell
vercel --prod
```

## Project Configuration

- **Turborepo**: Configured in `turbo.json` for optimized builds and caching
- **TypeScript**: All apps use TypeScript
- **Next.js 14**: Using the App Router
- **ESLint**: Configured for all apps

## Available Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps
- `npm run lint` - Lint all apps
- `npm run format` - Format code with Prettier

## Architecture

This is a microfrontend architecture where:

- The **Shell** app acts as the main host application that embeds the deployed microfrontends
- Each microfrontend (Payments, Profile, Offers) can be developed and deployed independently
- All apps share the same monorepo for code sharing and dependency management
- Turborepo handles build orchestration and caching
- The shell app uses **iframe-based integration** to embed the deployed microfrontends

### How Shell App Integrates Microfrontends

The shell app embeds the deployed microfrontends using iframes. Each microfrontend route (`/payments`, `/profile`, `/offers`) loads the corresponding deployed app in an iframe.

**Configuration:**

1. After deploying each microfrontend to Vercel, note their deployment URLs
2. Configure environment variables in the Shell app:

   **For Local Development:**
   Create a `.env.local` file in `apps/shell/`:
   ```env
   NEXT_PUBLIC_PAYMENTS_URL=http://localhost:3001
   NEXT_PUBLIC_PROFILE_URL=http://localhost:3002
   NEXT_PUBLIC_OFFERS_URL=http://localhost:3003
   ```

   **For Vercel Deployment:**
   In your Vercel project settings for the Shell app, add these environment variables:
   - `NEXT_PUBLIC_PAYMENTS_URL` = `https://your-payments-app.vercel.app`
   - `NEXT_PUBLIC_PROFILE_URL` = `https://your-profile-app.vercel.app`
   - `NEXT_PUBLIC_OFFERS_URL` = `https://your-offers-app.vercel.app`

3. The shell app will automatically load the microfrontends from these URLs

## Next Steps

1. Deploy each microfrontend to Vercel
2. Configure environment variables in the Shell app with the deployed URLs
3. Implement shared components/utilities in a `packages` directory
4. Set up CI/CD pipelines
5. Consider alternative integration methods (module federation, web components) if needed

## License

MIT
