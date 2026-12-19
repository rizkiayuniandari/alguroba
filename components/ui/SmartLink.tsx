"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SmartLinkProps {
  href: string;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}
export default function SmartLink({ href, external, className, onClick, children }: SmartLinkProps) {
  const pathname = usePathname();

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
    );
  }

  const isHash = href.startsWith("#");

  if (isHash && pathname === "/") {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={isHash ? `/${href}` : href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}