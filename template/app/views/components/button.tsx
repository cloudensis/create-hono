import type { JSX } from "hono/jsx";

type Props = Omit<JSX.IntrinsicElements["button"], "class"> & {
  variant?: "default" | "primary" | "danger";
  /** 指定すると <a> で描画する */
  href?: string;
};

export function Button({ variant = "default", href, children, ...props }: Props) {
  const data = variant === "default" ? undefined : variant;
  return href ? (
    <a class="button" data-variant={data} href={href}>
      {children}
    </a>
  ) : (
    <button class="button" data-variant={data} {...props}>
      {children}
    </button>
  );
}
