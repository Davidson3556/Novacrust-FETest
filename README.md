# NovaCrust - Crypto Exchange Platform

A modern, user-friendly cryptocurrency exchange platform built with Next.js 16 and React 19. Convert crypto to fiat currency with a seamless multi-step flow.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)

## ✨ Features

### Core Functionality

- **Crypto to Cash Conversion** - Exchange cryptocurrencies (ETH, USDT) to Nigerian Naira (NGN)
- **Real-time Exchange Rates** - Automatic calculation of receive amounts based on live rates
- **Multi-step Transaction Flow** - Intuitive 5-step process from exchange to confirmation
- **Bank Account Integration** - Nigerian bank selection with account number validation
- **Transaction Tracking** - Unique transaction IDs for every exchange

### User Experience

- **Modern UI/UX** - Clean, pill-shaped input fields with Figma-aligned design
- **Toast Notifications** - Success and error feedback using Sonner
- **Form Validation** - Email validation, phone number formatting, numeric-only account numbers
- **Responsive Design** - Optimized for all screen sizes
- **Country Flag Integration** - Visual country indicators for currencies

### Coming Soon

- Cash to Crypto conversion
- Crypto to Fiat Loan feature
- Support for additional African currencies (KES, GHS, ZMW, ZAR, TZS, XAF)

## 🛠️ Tech Stack

| Technology             | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| **Next.js 16**         | React framework with App Router                  |
| **React 19**           | UI library                                       |
| **TypeScript**         | Type safety                                      |
| **Tailwind CSS 4**     | Utility-first styling                            |
| **Radix UI**           | Accessible UI primitives (Tabs, Select, Popover) |
| **Sonner**             | Toast notifications                              |
| **Lucide React**       | Icon library                                     |
| **react-country-flag** | Country flag components                          |

## 📁 Project Structure

```
├── app/
│   ├── crypto-exchange/     # Exchange page route
│   │   └── page.tsx         # Main exchange orchestrator
│   ├── globals.css          # Global styles & custom fonts
│   ├── layout.tsx           # Root layout with fonts & Toaster
│   └── page.tsx             # Home page (redirects to exchange)
├── components/
│   ├── crypto/              # Exchange-specific components
│   │   ├── exchange-form.tsx        # Main exchange form with tabs
│   │   ├── recipient-details.tsx    # Bank & account selection
│   │   ├── recipient-contact.tsx    # Email & phone input
│   │   ├── send-confirmation.tsx    # Wallet address & details
│   │   ├── transaction-success.tsx  # Success confirmation
│   │   └── copy-button.tsx          # Copy to clipboard utility
│   └── ui/                  # Reusable UI components (Shadcn/UI)
├── lib/
│   ├── crypto-utils.ts      # Currency data, types & utilities
│   └── utils.ts             # General utility functions
└── public/
    ├── crypto/              # Cryptocurrency icons (ETH, USDT, etc.)
    ├── wallets/             # Wallet icons (Metamask, Rainbow, etc.)
    └── icons/               # App icons & branding
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd test
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📜 Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## 🔄 Transaction Flow

```mermaid
graph LR
    A[Exchange Form] --> B[Recipient Details]
    B --> C[Recipient Contact]
    C --> D[Send Confirmation]
    D --> E[Transaction Success]
```

### Step 1: Exchange Form

- Select cryptocurrency (ETH, USDT on various networks)
- Enter amount to exchange
- Choose receiving currency (NGN)
- Select payment source and destination wallet
- View real-time conversion rates

### Step 2: Recipient Details

- Select Nigerian bank from dropdown
- Enter 10-digit account number
- Auto-lookup account holder name

### Step 3: Recipient Contact

- Enter recipient email with validation
- Enter phone number with country code selector
- Supports multiple African country codes

### Step 4: Send Confirmation

- View generated wallet address
- Confirm transaction details (amount, network, wallet)
- Copy wallet address to clipboard

### Step 5: Transaction Success

- View success confirmation
- Copy transaction ID
- Return to home for new transaction

## 🎨 Design System

### Colors

| Color      | Hex       | Usage                    |
| ---------- | --------- | ------------------------ |
| Primary    | `#013941` | Buttons, headings, links |
| Secondary  | `#4F4F4F` | Body text                |
| Border     | `#E0E0E0` | Input borders            |
| Background | `#F7F7F7` | Card backgrounds         |
| Accent     | `#E5FBF2` | Success highlights       |
| Error      | `#DC2626` | Error states             |

### Typography

- **Outfit** - Body text, input values
- **Clash Display** - Headings, tab labels

### Components

- Pill-shaped inputs (60px height, 30px radius)
- Rounded buttons (full radius)
- Cards with subtle shadows

## 🔐 Validation Rules

| Field          | Validation                   |
| -------------- | ---------------------------- |
| Email          | RFC 5322 compliant regex     |
| Phone          | Country-specific digit count |
| Account Number | Numeric only, 10 digits      |
| Amount         | Positive numbers only        |

## 🌍 Supported Currencies

### Cryptocurrencies

- Ethereum (ETH)
- Tether on CELO (USDT)
- Tether on TON (USDT)
- Tether on BNB (USDT)

### Fiat Currencies

- Nigerian Naira (NGN) ✅ Active
- Kenyan Shilling (KES) 🔜 Coming Soon
- Ghanaian Cedi (GHS) 🔜 Coming Soon
- Zambian Kwacha (ZMW) 🔜 Coming Soon
- South African Rand (ZAR) 🔜 Coming Soon
- Tanzanian Shilling (TZS) 🔜 Coming Soon
- CFA Franc (XAF) 🔜 Coming Soon

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

---


