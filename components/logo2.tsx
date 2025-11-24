import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative h-18 w-36 rounded-2xl", className)}>
      <Image
        src="/logo2.png"
        alt="Logo"
        fill
        style={{ objectFit: "contain" }}
      />
    </div>
  );
};
