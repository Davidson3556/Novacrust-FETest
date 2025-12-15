"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChevronDown, Search } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import type { Currency } from "@/lib/crypto-utils";

interface CurrencyCardProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  selectedCurrency: Currency | null;
  onCurrencySelect: (currency: Currency) => void;
  currencies: Currency[];
  isFiat?: boolean;
}

export function CurrencyCard({
  label,
  value,
  onChange,
  readOnly = false,
  selectedCurrency,
  onCurrencySelect,
  currencies,
  isFiat = false,
}: CurrencyCardProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      currency.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCryptoLogo = (iconPath: string, size: number = 24) => {
    if (iconPath.startsWith("/crypto/")) {
      return (
        <Image
          src={iconPath}
          alt="crypto"
          width={size}
          height={size}
          className="rounded-full"
        />
      );
    }
    return <span className="text-lg">💰</span>;
  };

  return (
    <div className="space-y-3">
      <div className="border border-[#E0E0E0] rounded-2xl p-4 bg-white">
        <label className="text-[#828282] font-medium">{label}</label>

        <div className="flex items-center justify-between">
          <Input
            type={readOnly ? "text" : "number"}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            readOnly={readOnly}
            className={`border-0 font-semibold p-0 h-auto focus-visible:ring-0 flex-1 text-[#000E10] ${
              readOnly ? "bg-transparent cursor-default" : ""
            }`}
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 600,
              fontSize: "24px",
              letterSpacing: "0%",
            }}
            placeholder="0.00"
          />

          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-4 py-2 border border-[#E0E0E0] bg-[#F7F7F7] rounded-xl hover:bg-gray-50"
              >
                {isFiat ? (
                  <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center border border-gray-200">
                    <ReactCountryFlag
                      countryCode={selectedCurrency?.countryCode || "NG"}
                      svg
                      style={{
                        width: "20px",
                        height: "20px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                ) : (
                  renderCryptoLogo(
                    selectedCurrency?.icon || "/crypto/eth.svg",
                    24
                  )
                )}
                <span
                  className="font-medium text-sm text-[#013941]"
                  style={{
                    fontFamily: "'Clash Display', sans-serif",
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "20px",
                    letterSpacing: "0%",
                  }}
                >
                  {selectedCurrency?.symbol || (isFiat ? "NGN" : "ETH")}
                </span>
                <ChevronDown className="h-4 w-4 text-[#013941]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 bg-white" align="end">
              <div className="p-4 space-y-4">
                {!isFiat && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#828282]" />
                    <Input
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                )}
                <div className="space-y-1 max-h-[300px] overflow-y-auto">
                  {filteredCurrencies.map((currency, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        if (!currency.comingSoon) {
                          onCurrencySelect(currency);
                          setOpen(false);
                          setSearchQuery("");
                        }
                      }}
                      disabled={currency.comingSoon}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        currency.comingSoon
                          ? "cursor-not-allowed opacity-70"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {isFiat ? (
                          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-gray-200">
                            <ReactCountryFlag
                              countryCode={
                                currency.countryCode || currency.symbol
                              }
                              svg
                              style={{ width: "2em", height: "2em" }}
                            />
                          </div>
                        ) : (
                          renderCryptoLogo(currency.icon, 32)
                        )}
                        <span className="font-medium text-sm">
                          {currency.symbol}
                          {!isFiat &&
                            currency.network &&
                            ` - ${currency.network}`}
                        </span>
                      </div>
                      {currency.comingSoon && (
                        <span className="text-xs text-[#013941] bg-white/50 px-2 py-1 rounded">
                          coming soon
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}
