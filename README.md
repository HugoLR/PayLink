# PayLink

PayLink is a proof-of-concept application for generating and managing payment links with end-to-end Stripe integration. It demonstrates the full lifecycle of a payment: creating a shareable link from an admin dashboard, completing the transaction through a dedicated checkout experience, and receiving real-time confirmation via Stripe webhooks.

## Demo

<div align="center">
  <a href="https://www.loom.com/share/4aa1c056c1d24d72b1bef765aec9049f">
    <img src="https://cdn.loom.com/sessions/thumbnails/4aa1c056c1d24d72b1bef765aec9049f-with-play.gif" alt="Watch the demo" width="700" />
  </a>
</div>

## Architecture

The project is organized as a **pnpm monorepo** using [pnpm workspaces](https://pnpm.io/workspaces). All applications live under the `apps/` directory and share root-level tooling (ESLint, Prettier, Husky, Commitlint).

```
paylink/
├── apps/
│   ├── api/          # REST API (Express + Prisma + Stripe)
│   ├── dashboard/    # Admin dashboard (React + Vite)
│   └── checkout/     # Payment page (Angular)
├── package.json      # Root scripts and shared dev dependencies
└── pnpm-workspace.yaml
```

### Applications

#### `apps/api` — REST API

Node.js/Express service that exposes the payment link and webhook endpoints. Persists data with **Prisma** over SQLite and integrates directly with the **Stripe API** for payment session creation and event handling.

| Dependency      | Purpose                                          |
| --------------- | ------------------------------------------------ |
| Express         | HTTP server                                      |
| Prisma + SQLite | Database ORM and local persistence               |
| Stripe Node SDK | Payment intent creation and webhook verification |
| nanoid          | Short unique ID generation for links             |
| tsx             | TypeScript execution in dev mode                 |

#### `apps/dashboard` — Admin Dashboard

React single-page application for creating and monitoring payment links. Built with Vite for fast development and includes a Storybook setup for isolated UI component development. The UI design draws inspiration from **Revolut's design language** — clean layouts, neutral color palette, and clear typographic hierarchy.

| Dependency           | Purpose                                   |
| -------------------- | ----------------------------------------- |
| React 19 + Vite      | UI framework and build tool               |
| MUI v6 (Material UI) | Component library and design system       |
| TanStack Query v5    | Server state management and data fetching |
| Tailwind CSS v4      | Utility-first styling                     |
| Storybook 8          | Component explorer and visual testing     |

#### `apps/checkout` — Checkout Page

Angular application rendered at the shareable payment link URL. Handles the Stripe payment form and displays confirmation once the payment is processed.

| Dependency                      | Purpose                               |
| ------------------------------- | ------------------------------------- |
| Angular 17                      | UI framework                          |
| Angular Material + CDK          | Component library                     |
| Stripe.js (`@stripe/stripe-js`) | Stripe Elements for secure card input |
| RxJS                            | Reactive state and async handling     |

---

## Getting Started

### Prerequisites

- **Node.js** >= 20.0.0
- **pnpm** >= 9.0.0 — install with `npm install -g pnpm`
- A [Stripe](https://stripe.com) account with test mode enabled
- [Stripe CLI](https://stripe.com/docs/stripe-cli) (required for local webhook forwarding)

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure the API environment

Create a `.env` file inside `apps/api/`:

```bash
cp apps/api/.env.example apps/api/.env
```

Fill in your Stripe test credentials:

```env
DATABASE_URL="file:./dev.db"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
PORT=3001
```

`STRIPE_SECRET_KEY` is available in your [Stripe dashboard](https://dashboard.stripe.com/test/apikeys). The webhook secret is generated in step 5.

### 3. Configure the Checkout environment

Open `apps/checkout/src/environments/environment.ts` and set your Stripe publishable key:

```ts
export const environment = {
	production: false,
	apiUrl: 'http://localhost:3001',
	stripePublishableKey: 'pk_test_...',
};
```

### 4. Set up the database

```bash
pnpm --filter api db:push      # creates the SQLite database and applies the schema
pnpm --filter api db:generate  # generates the Prisma client
```

### 5. Forward Stripe webhooks (local development)

In a separate terminal, start the Stripe CLI listener pointing at the API webhook endpoint:

```bash
stripe listen --forward-to localhost:3001/webhooks
```

Copy the webhook signing secret printed by the CLI (`whsec_...`) into `apps/api/.env` as `STRIPE_WEBHOOK_SECRET`.

### 6. Start all applications

```bash
pnpm run dev
```

This starts all three applications in parallel:

| App       | URL                   |
| --------- | --------------------- |
| API       | http://localhost:3001 |
| Dashboard | http://localhost:3000 |
| Checkout  | http://localhost:4200 |

---

## Storybook

The Dashboard includes a [Storybook](https://storybook.js.org/) setup for developing and documenting UI components in isolation.

**Start the Storybook dev server:**

```bash
pnpm --filter dashboard storybook
```

Storybook will be available at **http://localhost:6006**.

**Build a static Storybook:**

---

## Other Useful Commands

```bash
# Lint all packages
pnpm lint

# Format the entire codebase
pnpm format

# Open Prisma Studio (database GUI)
pnpm --filter api db:studio

# Build all packages
pnpm build
```
