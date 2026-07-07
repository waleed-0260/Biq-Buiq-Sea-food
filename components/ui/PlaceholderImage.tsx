import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface PlaceholderImageProps {
  variant?: "dark" | "light";
  className?: string;
  label?: string;
  iconClassName?: string;
}

export function PlaceholderImage({
  variant = "dark",
  className,
  label,
  iconClassName,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden",
        variant === "dark" ? "bg-gray-800" : "bg-gray-300",
        className
      )}
    >
      <ImageIcon
        className={cn(
          variant === "dark" ? "text-gray-600" : "text-gray-400",
          "size-8",
          iconClassName
        )}
      />
      {label && (
        <span
          className={cn(
            "absolute bottom-2 left-2 text-xs font-medium",
            variant === "dark" ? "text-gray-500" : "text-gray-500"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
