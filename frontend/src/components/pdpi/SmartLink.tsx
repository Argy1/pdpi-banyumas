import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

/**
 * Satu tautan untuk semua jenis tujuan: halaman web ini berpindah tanpa muat ulang,
 * situs luar dibuka di tab baru, sedangkan jangkar, email, telepon, dan unduhan apa adanya.
 */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  const isPage = href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/api/") && !href.startsWith("/storage/") && !href.endsWith(".xml");

  if (isPage) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }

  const external = /^(https?:)?\/\//i.test(href);

  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      {children}
    </a>
  );
}
