"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { banks } from "@/lib/crypto-utils";
import type { ExchangeFormData } from "@/lib/crypto-utils";

interface RecipientDetailsProps {
  formData: ExchangeFormData;
  onFormDataChange: (data: Partial<ExchangeFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function RecipientDetails({
  formData,
  onFormDataChange,
  onNext,
  onBack,
}: RecipientDetailsProps) {
  const handleNext = () => {
    if (!formData.selectedBank || !formData.accountNumber) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (!formData.accountName) {
      onFormDataChange({ accountName: "ODUTUGA GBEKE" });
    }
    onNext();
  };

  const handleAccountNumberChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "");
    onFormDataChange({ accountNumber: numericValue });
    if (numericValue.length === 10) {
      setTimeout(() => {
        onFormDataChange({ accountName: "ODUTUGA GBEKE" });
      }, 500);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10 mr-4"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-lg font-semibold flex-1 text-[#013941] text-center pr-10">
          Recipient details
        </h2>
      </div>

      <div className="space-y-6 flex-1">
        {/* Bank Selection */}
        <div className="space-y-2">
          <label className="text-sm text-[#013941] font-medium">Bank</label>
          <div className="border border-[#E0E0E0] rounded-[30px] mt-2 px-6 py-4 bg-white h-[60px] flex items-center">
            <Select
              value={formData.selectedBank?.id}
              onValueChange={(value) => {
                const bank = banks.find((b) => b.id === value);
                if (bank) {
                  onFormDataChange({ selectedBank: bank });
                }
              }}
            >
              <SelectTrigger className="w-full border-0 p-0 h-auto hover:bg-transparent focus:ring-0 justify-between">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {banks.map((bank) => (
                  <SelectItem key={bank.id} value={bank.id}>
                    <span>{bank.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Account Number */}
        <div className="space-y-2">
          <label className="text-sm text-[#013941] font-medium">
            Account number
          </label>
          <div className="mt-2">
            <Input
              type="text"
              placeholder="Enter your account number"
              value={formData.accountNumber}
              onChange={(e) => handleAccountNumberChange(e.target.value)}
              maxLength={10}
              className="h-[60px] border border-[#E0E0E0] rounded-[30px] bg-white px-6 py-4"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-[#013941] font-medium mb-8">
            Account name
          </label>
          <div className="h-[60px] mt-2 px-6 py-4 flex items-center bg-[#F2F2F2] rounded-[30px] text-[#013941] font-normal text-base">
            {formData.accountName || " "}
          </div>
        </div>
      </div>

      <div className="pt-8">
        <Button
          onClick={handleNext}
          className="w-full bg-[#013941] hover:bg-[#012a31] text-white h-14 text-base font-medium rounded-full shadow-lg"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
