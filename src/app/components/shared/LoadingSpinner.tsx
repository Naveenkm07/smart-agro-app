import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 gap-4">
      <div className="relative">
        <Loader2 className="w-12 h-12 text-[#2E7D32] animate-spin" />
        <div className="absolute inset-0 bg-[#2E7D32] opacity-20 blur-xl rounded-full animate-pulse" />
      </div>
      <p className="text-gray-600">{message}</p>
    </div>
  );
}
