"use client";

import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PaymentMethod, Bank } from "@/lib/crypto-utils";

interface PaymentMethodSelectorProps {
  label: string;
  selectedId?: string;
  onSelect: (id: string) => void;
  options: PaymentMethod[] | Bank[];
  placeholder: string;
  showIcon?: boolean;
}

export function PaymentMethodSelector({
  label,
  selectedId,
  onSelect,
  options,
  placeholder,
  showIcon = false,
}: PaymentMethodSelectorProps) {
  const isPaymentMethod = (
    option: PaymentMethod | Bank
  ): option is PaymentMethod => {
    return "icon" in option;
  };

  return (
    <div className="space-y-3">
      <label className="text-[#013941] font-medium">{label}</label>
      <div className="border border-[#E0E0E0] rounded-2xl mt-2 p-4 bg-white">
        <Select value={selectedId} onValueChange={onSelect}>
          <SelectTrigger className="w-full border-0 p-0 h-auto hover:bg-transparent focus:ring-0">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                <div className="flex items-center gap-3">
                  {showIcon && isPaymentMethod(option) && (
                    <Image
                      src={option.icon}
                      alt={option.name}
                      width={24}
                      height={24}
                    />
                  )}
                  <span>{option.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
