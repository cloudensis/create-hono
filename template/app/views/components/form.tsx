import type { Child, JSX } from "hono/jsx";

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

type FieldProps = {
  label: string;
  /** 中の入力欄の id */
  for: string;
  /** 入力欄には aria-invalid と aria-describedby={`${for}-error`} を付ける */
  error?: string | undefined;
  children: Child;
};

export function Field({ label, for: id, error, children }: FieldProps) {
  return (
    <div class="field">
      <label for={id}>{label}</label>
      {children}
      {error && (
        <p class="error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
