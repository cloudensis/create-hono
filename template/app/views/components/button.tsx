import type { JSX } from "hono/jsx";

type Props = Omit<JSX.IntrinsicElements["button"], "class"> & {
  variant?: "default" | "primary" | "danger";
};

export function Button({ variant = "default", children, ...props }: Props) {
  const data = variant === "default" ? undefined : variant;
  return (
    <button class="button" data-variant={data} {...props}>
      {children}
    </button>
  );
}
