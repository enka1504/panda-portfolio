"use client";

import { useCallback, type AnchorHTMLAttributes, type MouseEvent } from "react";

type HashLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: React.ReactNode;
};

export function HashLink({
  href,
  children,
  className,
  ...props
}: HashLinkProps) {
  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith("#")) {
        return;
      }

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);

      if (!targetEl) {
        return;
      }

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    },
    [href],
  );

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
