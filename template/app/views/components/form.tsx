import type { JSX } from "hono/jsx";

type InputProps = Omit<JSX.IntrinsicElements["input"], "class">;
type SelectProps = Omit<JSX.IntrinsicElements["select"], "class">;
type TextareaProps = Omit<JSX.IntrinsicElements["textarea"], "class">;

export function Input(props: InputProps) {
  return <input class="control" {...props} />;
}

export function Select({ children, ...props }: SelectProps) {
  return (
    <select class="control" {...props}>
      {children}
    </select>
  );
}

export function Textarea({ children, ...props }: TextareaProps) {
  return (
    <textarea class="control" {...props}>
      {children}
    </textarea>
  );
}
