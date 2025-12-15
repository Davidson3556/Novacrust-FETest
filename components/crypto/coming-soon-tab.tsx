"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ComingSoonTabProps {
  title: string;
  description: string;
  email: string;
  onEmailChange: (email: string) => void;
  onSubmit: () => void;
}

export function ComingSoonTab({
  title,
  description,
  email,
  onEmailChange,
  onSubmit,
}: ComingSoonTabProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6 py-12">
      <div className="space-y-4">
        <h2
          className="text-[32px] font-medium text-[#013941] text-center"
          style={{
            fontFamily: "'Clash Display', sans-serif",
            fontWeight: 500,
            lineHeight: "100%",
          }}
        >
          {title}
        </h2>
        <p className="text-[#4F4F4F] max-w-sm">
          {description}
          <br />
          Enter your email and we&apos;ll let you know the moment it&apos;s
          live.
        </p>
      </div>

      <div className="w-full max-w-sm space-y-2">
        <label className="text-[#013941] font-medium text-left block">
          Email
        </label>
        <div className="mt-2">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            className="h-[60px] border border-[#E0E0E0] rounded-[30px] bg-white px-6 py-4"
          />
        </div>
      </div>

      <Button
        onClick={onSubmit}
        className="w-full max-w-sm bg-[#013941] hover:bg-[#012a31] text-white py-6 text-base font-medium rounded-full h-14"
      >
        Update me
      </Button>
    </div>
  );
}
