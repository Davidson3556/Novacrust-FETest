"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Info } from "lucide-react";
import { CopyButton } from "./copy-button";
import type { ExchangeFormData } from "@/lib/crypto-utils";
import { generateWalletAddress } from "@/lib/crypto-utils";
import { useEffect } from "react";

interface SendConfirmationProps {
  formData: ExchangeFormData;
  onFormDataChange: (data: Partial<ExchangeFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SendConfirmation({
  formData,
  onFormDataChange,
  onNext,
  onBack,
}: SendConfirmationProps) {
  useEffect(() => {
    if (!formData.walletAddress) {
      onFormDataChange({ walletAddress: generateWalletAddress() });
    }
  }, [formData.walletAddress, onFormDataChange]);

  const formatAddress = (address: string) => {
    if (!address) return "";
    return address.slice(0, 20);
  };

  const amount = formData.youPay || "100";
  const currency = formData.selectedPayCurrency?.symbol || "ETH";
  const network = formData.selectedPayCurrency?.network || currency;

  return (
    <div className="w-full max-w-md mx-auto p-6 min-h-screen flex flex-col">
      <div className="flex items-center mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10 mr-4"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-lg text-[#013941] font-semibold flex-1 text-center pr-10">
          Send {currency} to the address below
        </h2>
      </div>

      <div className="space-y-6 flex-1">
        <div className="flex justify-center">
          <div className="flex items-center gap-2 h-[40px] px-4 py-2 bg-[#E5FBF2] border border-[#CCF6E5] rounded-[30px]">
            <span className="font-mono text-base text-[#013941] font-medium">
              {formatAddress(formData.walletAddress)}
            </span>
            <CopyButton text={formData.walletAddress} />
          </div>
        </div>

        <div className="bg-[#F7F7F7] rounded-[10px] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-sm text-[#4F4F4F]">Amount to send</span>
            <div className="flex items-center gap-2">
              <span className=" font-medium text-[#013941]">
                {amount} {currency}
              </span>
              <CopyButton text={`${amount} ${currency}`} />
            </div>
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-sm text-[#4F4F4F]">Network</span>
            <span className="text-sm font-medium">{network}</span>
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-sm text-[#4F4F4F]">Wallet</span>
            <span className="text-sm font-medium">Other</span>
          </div>
        </div>

        <div className="flex gap-3 px-2">
          <Info className="h-5 w-5 text-[#013941] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[#4F4F4F] leading-relaxed">
            Only send ({currency}) to this address. Ensure the sender is on the
            ({network}) network otherwise you might lose your deposit
          </p>
        </div>
      </div>

      <div className="pt-8">
        <Button
          onClick={onNext}
          className="w-full bg-[#013941] hover:bg-[#012a31] text-white h-14 text-base font-medium rounded-full shadow-lg"
        >
          I have sent it
        </Button>
      </div>
    </div>
  );
}
