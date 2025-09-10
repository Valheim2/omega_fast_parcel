import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <div className="z-20 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-4 md:mx-8 flex h-14 items-center gap-4">
        <p className="text-xs md:text-sm leading-loose text-muted-foreground text-left">
          Copyright © {(new Date()).getFullYear()}
        </p>
        <Image
          src="/logo-2.png"
          alt="Logo"
          priority
          className="w-[auto] h-8 mr-1"
          width={120}
          height={60}
        />
      </div>
    </div>  
  );
}
