"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import { toast } from "sonner";
import type { ExchangeFormData } from "@/lib/crypto-utils";

interface RecipientContactProps {
  formData: ExchangeFormData;
  onFormDataChange: (data: Partial<ExchangeFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const countryCodes = [
  { code: "+234", country: "NG", name: "Nigeria", digits: 10 },
  { code: "+254", country: "KE", name: "Kenya", digits: 9 },
  { code: "+233", country: "GH", name: "Ghana", digits: 9 },
  { code: "+260", country: "ZM", name: "Zambia", digits: 9 },
  { code: "+27", country: "ZA", name: "South Africa", digits: 9 },
  { code: "+255", country: "TZ", name: "Tanzania", digits: 9 },
  { code: "+237", country: "CM", name: "Cameroon", digits: 9 },
];

export function RecipientContact({
  formData,
  onFormDataChange,
  onNext,
  onBack,
}: RecipientContactProps) {
  const [countryCode, setCountryCode] = useState("+234");
  const [phoneNumber, setPhoneNumber] = useState("");

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleNext = () => {
    const requiredDigits = selectedCountry?.digits || 10;

    if (!formData.recipientEmail || !phoneNumber) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!isValidEmail(formData.recipientEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (phoneNumber.length !== requiredDigits) {
      toast.error(`Phone number must be ${requiredDigits} digits`);
      return;
    }

    onFormDataChange({ recipientPhone: `${countryCode}${phoneNumber}` });
    onNext();
  };

  const selectedCountry = countryCodes.find((c) => c.code === countryCode);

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
        <h2 className="text-lg font-semibold flex-1 text-center text-[#013941] pr-10">
          Recipient details
        </h2>
      </div>

      <div className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className="text-sm text-[#013941] font-medium">
            Recipient email
          </label>
          <div className="mt-2">
            <Input
              type="email"
              placeholder="Enter recipient email"
              value={formData.recipientEmail || ""}
              onChange={(e) =>
                onFormDataChange({ recipientEmail: e.target.value })
              }
              className="h-[60px] border border-[#E0E0E0] rounded-[30px] bg-white px-6 py-4 [&:-webkit-autofill]:bg-white [&:-webkit-autofill:hover]:bg-white [&:-webkit-autofill:focus]:bg-white [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_white]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-[#013941] font-medium">
            Recipient phone number
          </label>
          <div className="mt-2">
            <div className="flex items-center h-[60px] border border-[#E0E0E0] rounded-[30px] bg-white overflow-hidden">
              <div className="h-full bg-[#FCFCFC] flex items-center px-2">
                <Select value={countryCode} onValueChange={setCountryCode}>
                  <SelectTrigger className="w-auto h-auto border-0 rounded-none bg-transparent px-3 py-2 focus:ring-0">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium">{countryCode}</span>
                      {selectedCountry && (
                        <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center">
                          <ReactCountryFlag
                            countryCode={selectedCountry.country}
                            svg
                            style={{
                              width: "20px",
                              height: "20px",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {countryCodes.map((country) => (
                      <SelectItem key={country.code} value={country.code}>
                        <div className="flex items-center gap-2">
                          <ReactCountryFlag
                            countryCode={country.country}
                            svg
                            style={{ width: "1.2em", height: "1.2em" }}
                          />
                          <span>{country.code}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="h-14 w-[1px] bg-[#E0E0E0] mx-1"></div>
              <Input
                type="tel"
                placeholder={
                  selectedCountry?.digits === 10
                    ? "000 - 000 - 00000"
                    : "000 - 000 - 0000"
                }
                value={phoneNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ""); // Only allow digits
                  if (value.length <= (selectedCountry?.digits || 10)) {
                    setPhoneNumber(value);
                  }
                }}
                maxLength={selectedCountry?.digits || 10}
                className="flex-1 h-full border-0 rounded-none bg-transparent focus-visible:ring-0 px-4 placeholder:text-[#828282]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <Button
          onClick={handleNext}
          className="w-full bg-[#013941] hover:bg-[#012a31] text-white h-14 text-base font-medium rounded-full "
        >
          Next
        </Button>
      </div>
    </div>
  );
}
