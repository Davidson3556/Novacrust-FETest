export interface Currency {
  symbol: string;
  name: string;
  icon: string;
  network?: string;
  countryCode?: string;
  comingSoon?: boolean;
  priceInNGN?: number; 
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

export interface Bank {
  id: string;
  name: string;
}

export interface ExchangeFormData {
  youPay: string;
  youReceive: string;
  selectedPayCurrency: Currency | null;
  selectedReceiveCurrency: Currency | null;
  selectedPayFrom: PaymentMethod | null;
  selectedPayTo: PaymentMethod | null;
  selectedBank: Bank | null;
  accountNumber: string;
  accountName: string;
  recipientEmail: string;
  recipientPhone: string;
  walletAddress: string;
  transactionId: string;
}

export const currencies: Currency[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    icon: "/crypto/eth.svg",
    priceInNGN: 5850000,
  }, 
  {
    symbol: "USDT",
    name: "Tether (CELO)",
    icon: "/crypto/celo.svg",
    network: "CELO",
    priceInNGN: 1670,
  }, 
  {
    symbol: "USDT",
    name: "Tether (TON)",
    icon: "/crypto/ton.svg",
    network: "TON",
    priceInNGN: 1670,
  },
  {
    symbol: "USDT",
    name: "Tether (BNB)",
    icon: "/crypto/bnb.svg",
    network: "BNB",
    priceInNGN: 1670,
  },
];


export const fiatCurrencies: Currency[] = [
  { symbol: "NGN", name: "Nigeria", icon: "🇳🇬", countryCode: "NG" },
  {
    symbol: "KES",
    name: "Kenya",
    icon: "🇰🇪",
    countryCode: "KE",
    comingSoon: true,
  },
  {
    symbol: "GHS",
    name: "Ghana",
    icon: "🇬🇭",
    countryCode: "GH",
    comingSoon: true,
  },
  {
    symbol: "ZMW",
    name: "Zambia",
    icon: "🇿🇲",
    countryCode: "ZM",
    comingSoon: true,
  },
  {
    symbol: "ZAR",
    name: "South Africa",
    icon: "🇿🇦",
    countryCode: "ZA",
    comingSoon: true,
  },
  {
    symbol: "TZS",
    name: "Tanzania",
    icon: "🇹🇿",
    countryCode: "TZ",
    comingSoon: true,
  },
  {
    symbol: "XAF",
    name: "Cameroon",
    icon: "🇨🇲",
    countryCode: "CM",
    comingSoon: true,
  },
];

export const paymentMethods: PaymentMethod[] = [
  { id: "metamask", name: "Metamask", icon: "/wallets/metamask.svg" },
  { id: "rainbow", name: "Rainbow", icon: "/wallets/rainbow.svg" },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "/wallets/walletconnect.svg",
  },
  {
    id: "other",
    name: "Other Crypto Wallets (Binance, Conibase, Bybit etc)",
    icon: "/wallets/other.svg",
  },
];

export const banks: Bank[] = [
  { id: "moniepoint", name: "Moniepoint" },
  { id: "gtbank", name: "GTBank" },
  { id: "access", name: "Access Bank" },
  { id: "zenith", name: "Zenith Bank" },
  { id: "firstbank", name: "First Bank" },
  { id: "uba", name: "UBA" },
];

export const formatCurrency = (amount: string, symbol: string): string => {
  if (!amount || isNaN(parseFloat(amount))) return `0.00 ${symbol}`;
  return `${parseFloat(amount).toFixed(2)} ${symbol}`;
};

export const generateTransactionId = (): string => {
  return `NG${Date.now().toString().slice(-8)}`;
};

export const generateWalletAddress = (): string => {
  const chars = "0123456789abcdef";
  let address = "0x";
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
};
