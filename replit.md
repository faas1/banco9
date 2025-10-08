# Pluggy.ai Banking Authentication MVP

## Overview
This project is a minimalist MVP designed to test Pluggy.ai credentials through a banking authentication flow via QR code. It enables users to select a Brazilian bank, input their CPF, and connect their bank account using Pluggy's official widget that displays a QR code for authentication. The system aims to provide a reliable and user-friendly banking integration solution, drawing inspiration from leading fintech designs like Stripe, Plaid, and Nubank.

## User Preferences
Preferred communication style: Simple, everyday language (Portuguese).

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript.
- **Build System**: Vite for development and serving from `client/`.
- **Routing**: Wouter for client-side navigation.
- **UI/UX**:
    - Shadcn/ui (New York variant) with Radix UI primitives.
    - Tailwind CSS for styling with custom design tokens.
    - Theming with light/dark mode support using HSL values.
    - Design principles emphasize trust, clean interfaces, and progressive disclosure.
- **State Management**:
    - TanStack Query for server state and data fetching.
    - Local React state for UI flow control.
    - Custom hooks for responsiveness and toast notifications.
- **Multi-Step Flow**: Implements a wizard-style flow with three steps: Bank Selection, CPF Entry, and Pluggy Widget integration for QR code authentication.
- **Layout**: Persistent header, sidebar navigation, and the Pluggy widget operating within a modal for a fluid user experience.

### Backend
- **Framework**: Express.js on Node.js with ESM modules and TypeScript.
- **API Design**: RESTful endpoints under `/api`, primarily `GET/POST /api/pluggy/connect-token` for generating Pluggy authentication tokens. Includes logging and error handling middleware.
- **Authentication Flow**: The backend orchestrates Pluggy authentication by first obtaining an API key using client credentials, then generating a connect token with a unique client user ID, and finally returning an access token to the frontend.
- **Multi-User Configuration**: Supports custom Pluggy credentials (Client ID, Client Secret) provided by users via headers (`X-Pluggy-Client-Id`, `X-Pluggy-Client-Secret`), with a fallback to Replit Secrets if user-provided credentials are not present.

### Core Features
- **Bank Selection Interface**: Responsive grid with search and visual feedback.
- **CPF Input with Validation**: Automatic masking and real-time validation.
- **Pluggy Widget Integration**: Secure generation of connect tokens via the backend, utilizing the `react-pluggy-connect` official widget for QR code, OAuth, and other authentication methods.
- **Status and Feedback**: Progress indicators, success/error messages with animations, and navigation.
- **Responsive Design**: Mobile-first approach with adaptive components.
- **Dashboard**: Displays connected banks, accounts with balances, and transactions/invoices. Includes empty states and real-time synchronization.

## External Dependencies

- **Pluggy.ai**: Primary service for banking data aggregation.
    - Requires `PLUGGY_CLIENT_ID` and `PLUGGY_CLIENT_SECRET`.
    - API Endpoints: `https://api.pluggy.ai/auth` (for API key) and `https://api.pluggy.ai/connect_token` (for connect token).
    - Frontend Component: `react-pluggy-connect` widget.
- **Design System**:
    - Google Fonts CDN (Inter font family).
    - Radix UI primitives.
    - Tailwind CSS with PostCSS.
- **Type Safety & Validation**: Zod for runtime validation and type inference, with shared schemas between client and server.

## Recent Changes

### 2025-10-08: Transaction Calculation Bug Fixes (Completed)
- ✅ Fixed critical bug with negative transaction amounts by using Math.abs() for DEBIT values
- ✅ Implemented full pagination to fetch ALL transaction pages (22 pages with 426 transactions + 3 pages with 60 transactions)
- ✅ Added POSTED-only filter to exclude PENDING transactions from calculations
- ✅ **Fixed major duplication bug**: Removed 460 duplicate transactions across accounts
  - Same transaction IDs appeared in both bank account and credit card
  - Implemented Map-based deduplication using transaction IDs
  - Result: 500 total transactions → 40 unique transactions
- ✅ Monthly invoice calculations now accurate:
  - July 2025: R$ 3.046,55 ✓
  - August 2025: R$ 2.916,16 ✓
- 📝 Technical notes:
  - Pluggy API returns DEBIT transactions with negative amounts (require Math.abs)
  - Duplicate "Pagamento de fatura" transactions were counted 3x before fix
  - Transaction deduplication is essential for multi-account setups

### 2025-10-08: Bills API Integration - Correção de Cálculos (Completed)
- ✅ **Implementada integração com Bills API do Pluggy** para cálculos corretos de faturas
- ✅ Adicionado endpoint backend: `GET /api/pluggy/bills?accountId={id}`
- ✅ Dashboard agora busca Bills (faturas) de contas de cartão de crédito
- ✅ Função `groupTransactionsByMonth` atualizada para usar Bills quando disponível:
  - **Com Bill**: Usa `totalAmount` da API (valor correto da fatura em centavos ÷ 100)
  - **Sem Bill**: Fallback para cálculo manual (mês atual/fatura aberta)
- ✅ Bills incluem automaticamente:
  - Todas as transações do período
  - Finance charges (IOF, juros, taxas)
  - Valor total correto calculado pelo Pluggy
- 📝 **Por que Bills são necessários:**
  - Cálculo manual não inclui finance charges
  - Pluggy já calcula o valor correto com todas as taxas
  - Bills só aparecem quando fechadas/vencidas (limitação da API)
  - Mês atual pode não ter Bill ainda (fatura aberta)

### 2025-10-08: Replit Environment Setup (GitHub Import - Completed)
- ✅ Installed all npm dependencies successfully (including missing nanoid package)
- ✅ Configured development workflow on port 5000 with Vite dev server
- ✅ Verified Vite configuration includes `allowedHosts: true` for Replit proxy support
- ✅ Configured deployment settings using autoscale with build and start scripts
- ✅ Database (PostgreSQL) is configured but not currently used in application
- ✅ Application tested and verified working:
  - Home page displays banking connection interface correctly
  - Dashboard shows empty state with option to connect first bank
  - All navigation and UI components rendering correctly
  - Server running successfully on port 5000 with Express + Vite middleware
- ℹ️ Note: Pluggy API credentials (PLUGGY_CLIENT_ID, PLUGGY_CLIENT_SECRET) are optional and can be:
  - Set as environment variables in Replit Secrets, OR
  - Provided via HTTP headers (X-Pluggy-Client-Id, X-Pluggy-Client-Secret) for multi-tenant support

## Replit Environment Configuration

### Development Setup
- **Port**: 5000 (frontend and backend on same port)
- **Host**: 0.0.0.0 (configured in vite.config.ts and server/index.ts)
- **Proxy Support**: allowedHosts: true (configured in server/vite.ts)
- **Workflow**: `npm run dev` starts Express server with Vite middleware

### Deployment Configuration
- **Target**: Autoscale (stateless web application)
- **Build**: `npm run build` (compiles Vite frontend and esbuild backend)
- **Run**: `npm run start` (runs production server)

### Environment Variables Required
- `PLUGGY_CLIENT_ID`: Pluggy API client ID (optional, can be provided via headers)
- `PLUGGY_CLIENT_SECRET`: Pluggy API client secret (optional, can be provided via headers)
- `DATABASE_URL`: PostgreSQL connection string (configured but not used)