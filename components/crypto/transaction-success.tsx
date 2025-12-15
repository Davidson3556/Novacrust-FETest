"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CopyButton } from "./copy-button";
import type { ExchangeFormData } from "@/lib/crypto-utils";
import { generateTransactionId } from "@/lib/crypto-utils";
import { useEffect } from "react";

interface TransactionSuccessProps {
  formData: ExchangeFormData;
  onFormDataChange: (data: Partial<ExchangeFormData>) => void;
  onBackToHome: () => void;
}

export function TransactionSuccess({
  formData,
  onFormDataChange,
  onBackToHome,
}: TransactionSuccessProps) {
  useEffect(() => {
    if (!formData.transactionId) {
      onFormDataChange({ transactionId: generateTransactionId() });
    }
  }, [formData.transactionId, onFormDataChange]);

  return (
    <div className="w-full max-w-md mx-auto p-6 space-y-8 flex flex-col items-center justify-center min-h-[600px]">
      <Image
        src="/icons/NC BlackTrans BG.svg"
        alt="NovaCrust"
        width={177}
        height={24}
      />

      <div className="w-20 h-20 rounded-full flex items-center justify-center animate-[scale-in_0.5s_ease-out]">
        <Image
          src="/icons/Vector.svg"
          alt="Success"
          width={48}
          height={48}
          className="text-white"
        />
      </div>

      <style jsx>{`
        @keyframes scale-in {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-[#000E10]">
          Your transaction is processing.
        </h2>
        <p className="text-[#4F4F4F]">The recipient will receive it shortly.</p>
      </div>

      <div className="w-full max-w-[512px] bg-[#F7F7F7] border border-gray-200 rounded-[10px] px-6 py-4">
        <div className="flex items-center justify-between gap-6 text-sm">
          <span className="text-[#4F4F4F]">Transaction ID</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-medium text-[#013941]">
              {formData.transactionId}
            </span>
            <CopyButton text={formData.transactionId} />
          </div>
        </div>
      </div>

      <Button
        variant="link"
        onClick={onBackToHome}
        className="text-[#013941] hover:text-[#0a4646] font-bold text-base leading-none no-underline"
        style={{
          fontFamily: "Instrument Sans, sans-serif",
          letterSpacing: "0%",
        }}
      >
        Go back to home
      </Button>
    </div>
  );
}
