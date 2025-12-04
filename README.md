# Nuxt 4 Starter Kit with End-to-End Type Safety

A production-ready **Nuxt 4 full-stack starter template** featuring **Drizzle ORM**, **better-auth authentication**, **Nuxt UI components**, and complete **TypeScript end-to-end type safety**. Perfect for building modern, type-safe web applications with Vue.js and PostgreSQL.

## ✨ Features

- 🚀 **Nuxt 4** - The latest Vue.js meta-framework with improved performance and DX
- 🎨 **Nuxt UI** - Beautiful, accessible UI components with Tailwind CSS
- 🔐 **better-auth** - TypeScript-first authentication with organizations and API keys
- 🗄️ **Drizzle ORM** - Type-safe SQL ORM with zero runtime overhead
- 📊 **PostgreSQL** - Robust relational database with full type inference
- 🛡️ **Zod Validation** - Runtime type validation with drizzle-zod integration
- 🏢 **Multi-tenancy** - Built-in organization-based data isolation
- 🔑 **API Key Management** - Ready-to-use API key authentication
- ⚡ **Nitro Server** - Powerful server engine with edge deployment support

---

## 📚 Table of Contents

- [Quick Start](#quick-start)
- [Project Setup](#project-setup)
- [Tech Stack Overview](#tech-stack-overview)
- [Project Structure](#project-structure)
- [Server Architecture](#server-architecture)
- [End-to-End Type Safety](#end-to-end-type-safety)
- [Database Management](#database-management)
- [Authentication](#authentication)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd nuxt-starter

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials and secrets

# Run database migrations
pnpm db:migrate

# Seed the database (optional)
pnpm db:seed

# Start development server
pnpm dev
```

Visit `http://localhost:3000` to see your app running.

---

## 🛠️ Project Setup

### Prerequisites

- **Node.js** >= 18.x
- **pnpm** >= 8.x (recommended package manager)
- **PostgreSQL** database (local or cloud-hosted like Neon, Supabase, or Railway)

### Step-by-Step Installation

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment variables**
   
   Copy the example environment file and configure it:
   ```bash
   cp .env.example .env
   ```
   
   Required variables:
   ```env
   NUXT_SITE_URL=http://localhost:3000
   NUXT_DATABASE_URL=postgresql://user:password@host:5432/database
   BETTER_AUTH_SECRET=your-super-secret-key
   
   # Optional: Admin user for seeding
   ADMIN_NAME=Admin User
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=secure-password
   ```

3. **Set up the database**
   ```bash
   # Generate migrations from schema
   pnpm db:generate
   
   # Apply migrations to database
   pnpm db:migrate
   
   # Optional: Seed with test data
   pnpm db:seed
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   ```

---

## 🧱 Tech Stack Overview

### Core Framework

| Package | Purpose |
|---------|---------|
| **Nuxt** | Full-stack Vue.js framework with SSR/SSG/SPA support |
| **Vue** | Progressive JavaScript framework for building UIs |
| **TypeScript** | Adds static typing to JavaScript |

### UI & Styling

| Package | Purpose |
|---------|---------|
| **@nuxt/ui** | Pre-built Vue components (buttons, modals, tables, forms) |
| **TailwindCSS** | Utility-first CSS framework |

### Database & ORM

| Package | Purpose |
|---------|---------|
| **drizzle-orm** | Type-safe TypeScript ORM for SQL databases |
| **drizzle-zod** | Generates Zod schemas from Drizzle table definitions |
| **drizzle-kit** | CLI for migrations and database management |
| **postgres** | PostgreSQL driver for Node.js |

### Authentication

| Package | Purpose |
|---------|---------|
| **better-auth** | TypeScript-first authentication library |

### Validation

| Package | Purpose |
|---------|---------|
| **zod** | TypeScript-first schema validation library |

### Utilities

| Package | Purpose |
|---------|---------|
| **nanoid** | Secure unique ID generator |
| **dotenv** | Environment variable management |

---

## 📁 Project Structure

```
nuxt-starter/
├── app/                          # Frontend application
│   ├── assets/                   # Static assets (CSS, images)
│   │   └── css/main.css         # Global styles
│   ├── components/               # Vue components
│   ├── composables/              # Vue composables
│   │   └── useAPI.ts            # Type-safe API fetching composable
│   ├── layouts/                  # Page layouts
│   ├── middleware/               # Route middleware
│   │   └── auth.global.ts       # Global authentication middleware
│   ├── pages/                    # File-based routing pages
│   │   ├── index.vue            # Home page
│   │   ├── login.vue            # Login page
│   │   └── signup.vue           # Signup page
│   └── plugins/                  # Nuxt plugins
│
├── server/                       # Backend server code
│   ├── api/                      # API routes (Nitro handlers)
│   │   ├── auth/                # Auth endpoints (handled by better-auth)
│   │   └── todos/               # Todo CRUD endpoints
│   │       ├── index.get.ts     # GET /api/todos
│   │       ├── index.post.ts    # POST /api/todos
│   │       ├── index.put.ts     # PUT /api/todos
│   │       └── index.delete.ts  # DELETE /api/todos
│   ├── middleware/              # Server middleware
│   ├── utils/                   # Server utilities
│   │   ├── auth.ts              # Authentication helpers
│   │   ├── useDrizzle.ts        # Database connection singleton
│   │   ├── useId.ts             # ID generation helper
│   │   ├── repository/          # Database repositories
│   │   │   └── todo.repository.ts
│   │   └── services/            # Business logic services
│   │       ├── auth.service.ts
│   │       └── todo.service.ts
│   └── tasks/                   # Background tasks (Nitro tasks)
│
├── lib/                          # Shared library code
│   ├── auth.ts                   # better-auth server configuration
│   ├── auth-client.ts            # better-auth client configuration
│   └── database/
│       ├── schema.ts             # Drizzle schema definitions
│       ├── seed.ts               # Database seeding script
│       └── reset.ts              # Database reset script
│
├── shared/                       # Shared between client and server
│   └── utils/
│       └── zodSchemas.ts         # Shared Zod validation schemas
│
├── drizzle/                      # Generated migrations
├── drizzle.config.ts             # Drizzle Kit configuration
├── nuxt.config.ts                # Nuxt configuration
├── package.json
└── tsconfig.json
```

---

## 🏗️ Server Architecture

This starter implements a **clean, layered architecture** pattern that separates concerns and promotes maintainability, testability, and type safety.

### Three-Layer Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        API Layer                            │
│   server/api/**/*.ts - HTTP handlers (Nitro event handlers) │
│   • Request validation with Zod                             │
│   • Authentication/Authorization                            │
│   • Response formatting                                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Service Layer                          │
│   server/utils/services/*.ts - Business logic               │
│   • Orchestrates operations                                 │
│   • Handles complex business rules                          │
│   • Transaction management                                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Repository Layer                        │
│   server/utils/repository/*.ts - Data access                │
│   • Direct database operations                              │
│   • Type-safe queries with Drizzle                          │
│   • CRUD abstractions                                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Database Layer                          │
│   lib/database/schema.ts - Schema definitions               │
│   server/utils/useDrizzle.ts - Connection management        │
└─────────────────────────────────────────────────────────────┘
```

### Benefits of This Architecture

| Benefit | Description |
|---------|-------------|
| **Separation of Concerns** | Each layer has a single responsibility |
| **Testability** | Easy to unit test each layer in isolation |
| **Type Safety** | Full TypeScript coverage from database to API |
| **Maintainability** | Changes are localized to specific layers |
| **Scalability** | Easy to add new features following the pattern |
| **Multi-tenancy** | Organization-based data isolation built-in |

## 📝 License

MIT License - feel free to use this starter for your projects!

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Keywords**: nuxt 4 starter, nuxt typescript template, drizzle orm nuxt, nuxt authentication, better-auth nuxt, full-stack vue template, nuxt postgresql, type-safe nuxt, nuxt ui template, nuxt nitro starter, vue 3 full-stack, nuxt multi-tenant, nuxt zod validation, drizzle-zod, nuxt 4 boilerplate, nuxt 4 tutorial
