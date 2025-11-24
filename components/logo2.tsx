import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative h-16 w-16 rounded-2xl", className)}>
      <Image
        src="/companyLogo.png"
        alt="Logo"
        fill
        style={{ objectFit: "contain" }}
      />
    </div>
  );
};
