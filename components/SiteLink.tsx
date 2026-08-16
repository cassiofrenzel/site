import type { ComponentPropsWithoutRef } from "react";

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export function SiteLink({ href, ...props }: SiteLinkProps) {
  return <a href={href} {...props} />;
}
