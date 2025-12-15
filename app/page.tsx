"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ExchangeForm } from "@/components/crypto/exchange-form";
import { RecipientDetails } from "@/components/crypto/recipient-details";
import { RecipientContact } from "@/components/crypto/recipient-contact";
import { SendConfirmation } from "@/components/crypto/send-confirmation";
import { TransactionSuccess } from "@/components/crypto/transaction-success";
import type { ExchangeFormData } from "@/lib/crypto-utils";
import { fiatCurrencies, currencies } from "@/lib/crypto-utils";

type Step = 1 | 2 | 3 | 4 | 5;

export default function CryptoExchangePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<ExchangeFormData>({
    youPay: "1.00",
    youReceive: "1.00",
    selectedPayCurrency: currencies[0], 
    selectedReceiveCurrency: fiatCurrencies[0], 
    selectedPayFrom: null,
    selectedPayTo: null,
    selectedBank: null,
    accountNumber: "",
    accountName: "",
    recipientEmail: "",
    recipientPhone: "",
    walletAddress: "",
    transactionId: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleFormDataChange = (data: Partial<ExchangeFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 5) as Step);
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1) as Step);
  };

  const handleBackToHome = () => {
    setCurrentStep(1);
    setFormData({
      youPay: "1.00",
      youReceive: "1.00",
      selectedPayCurrency: currencies[0],
      selectedReceiveCurrency: fiatCurrencies[0],
      selectedPayFrom: null,
      selectedPayTo: null,
      selectedBank: null,
      accountNumber: "",
      accountName: "",
      recipientEmail: "",
      recipientPhone: "",
      walletAddress: "",
      transactionId: "",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#013941] flex flex-col items-center justify-center">
        <div className="animate-pulse">
          <Image
            src="/icons/NC BlackTrans BG.svg"
            alt="NovaCrust"
            width={120}
            height={48}
            className="invert"
          />
        </div>
        <div className="mt-8 flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white animate-[fadeIn_0.5s_ease-in]">
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
      
      {currentStep === 1 && (
        <ExchangeForm
          formData={formData}
          onFormDataChange={handleFormDataChange}
          onNext={handleNext}
        />
      )}

      {currentStep === 2 && (
        <RecipientDetails
          formData={formData}
          onFormDataChange={handleFormDataChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 3 && (
        <RecipientContact
          formData={formData}
          onFormDataChange={handleFormDataChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 4 && (
        <SendConfirmation
          formData={formData}
          onFormDataChange={handleFormDataChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 5 && (
        <TransactionSuccess
          formData={formData}
          onFormDataChange={handleFormDataChange}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
}
