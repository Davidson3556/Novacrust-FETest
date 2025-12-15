"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import type { ExchangeFormData } from "@/lib/crypto-utils";
import {
  currencies,
  fiatCurrencies,
  paymentMethods,
  banks,
} from "@/lib/crypto-utils";
import { CurrencyCard } from "./currency-card";
import { PaymentMethodSelector } from "./payment-method-selector";
import { ComingSoonTab } from "./coming-soon-tab";

interface ExchangeFormProps {
  formData: ExchangeFormData;
  onFormDataChange: (data: Partial<ExchangeFormData>) => void;
  onNext: () => void;
}

export function ExchangeForm({
  formData,
  onFormDataChange,
  onNext,
}: ExchangeFormProps) {
  const [cashToCryptoEmail, setCashToCryptoEmail] = useState("");
  const [cryptoToLoanEmail, setCryptoToLoanEmail] = useState("");

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailSubmit = (email: string) => {
    if (!email || email.trim() === "") {
      toast.error("Please enter your email address");
      return;
    }
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Email submitted successfully! We'll notify you when it's live.");
  };

  const formatNumberWithCommas = (num: number): string => {
    return num.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  useEffect(() => {
    if (formData.youPay && formData.selectedPayCurrency?.priceInNGN) {
      const payAmount = parseFloat(formData.youPay);
      if (!isNaN(payAmount)) {
        const receiveAmount = payAmount * formData.selectedPayCurrency.priceInNGN;
        const newReceiveValue = formatNumberWithCommas(receiveAmount);

        if (formData.youReceive !== newReceiveValue) {
          onFormDataChange({ youReceive: newReceiveValue });
        }
      }
    } else if (formData.youPay === "" || !formData.youPay) {
      if (formData.youReceive !== "") {
        onFormDataChange({ youReceive: "" });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.youPay, formData.selectedPayCurrency]);

  const handleConvert = () => {
    if (
      !formData.youPay ||
      !formData.selectedPayCurrency ||
      !formData.selectedReceiveCurrency
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (!formData.selectedPayFrom) {
      toast.error("Please select a payment method");
      return;
    }
    if (!formData.selectedBank) {
      toast.error("Please select a bank");
      return;
    }
    onNext();
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 space-y-8">
      <Tabs defaultValue="crypto-to-cash" className="w-full">
        <TabsList className="bg-[#F2F2F2] gap-2 h-auto p-1 mb-8 rounded-[30px]">
          <TabsTrigger
            value="crypto-to-cash"
            className="data-[state=active]:bg-[#013941] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-[#828282] rounded-[30px] px-4 py-2 text-[10px] md:text-sm font-medium transition-all"
          >
            Crypto to cash
          </TabsTrigger>
          <TabsTrigger
            value="cash-to-crypto"
            className="data-[state=active]:bg-[#013941] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-[#828282] rounded-[30px] px-4 py-2 text-[10px] md:text-sm font-medium transition-all"
          >
            Cash to crypto
          </TabsTrigger>
          <TabsTrigger
            value="crypto-to-loan"
            className="data-[state=active]:bg-[#013941] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-[#828282] rounded-[30px] px-4 py-2 text-[10px] md:text-sm font-medium transition-all"
          >
            Crypto to fiat loan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="crypto-to-cash" className="space-y-8 mt-0">
          <CurrencyCard
            label="You pay"
            value={formData.youPay}
            onChange={(value) => onFormDataChange({ youPay: value })}
            selectedCurrency={formData.selectedPayCurrency}
            onCurrencySelect={(currency) =>
              onFormDataChange({ selectedPayCurrency: currency })
            }
            currencies={currencies}
          />

          <CurrencyCard
            label="You receive"
            value={formData.youReceive}
            readOnly
            selectedCurrency={formData.selectedReceiveCurrency}
            onCurrencySelect={(currency) =>
              onFormDataChange({ selectedReceiveCurrency: currency })
            }
            currencies={fiatCurrencies}
            isFiat
          />

          <PaymentMethodSelector
            label="Pay from"
            selectedId={formData.selectedPayFrom?.id}
            onSelect={(id) => {
              const selected = paymentMethods.find((m) => m.id === id);
              if (selected) onFormDataChange({ selectedPayFrom: selected });
            }}
            options={paymentMethods}
            placeholder="Select an option"
            showIcon
          />

          <PaymentMethodSelector
            label="Pay to"
            selectedId={formData.selectedBank?.id}
            onSelect={(id) => {
              const selected = banks.find((b) => b.id === id);
              if (selected) onFormDataChange({ selectedBank: selected });
            }}
            options={banks}
            placeholder="Select your bank"
          />

          <Button
            onClick={handleConvert}
            className="w-full bg-[#013941] hover:bg-[#012a31] text-white py-6 text-base font-medium rounded-full h-14"
          >
            Convert now
          </Button>
        </TabsContent>

        <TabsContent value="cash-to-crypto" className="mt-0">
          <ComingSoonTab
            title="Coming Soon!"
            description="Cash to Crypto is almost here."
            email={cashToCryptoEmail}
            onEmailChange={setCashToCryptoEmail}
            onSubmit={() => handleEmailSubmit(cashToCryptoEmail)}
          />
        </TabsContent>

        <TabsContent value="crypto-to-loan" className="mt-0">
          <ComingSoonTab
            title="Coming Soon!"
            description="Crypto to fiat loan is almost here."
            email={cryptoToLoanEmail}
            onEmailChange={setCryptoToLoanEmail}
            onSubmit={() => handleEmailSubmit(cryptoToLoanEmail)}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
