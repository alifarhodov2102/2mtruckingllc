/**
 * US phone helpers.
 * formatPhone("+1 555 123 4567") → "(555) 123-4567". Keeps at most 10 digits.
 * US area codes never start with 0 or 1, so a leading "1" (country code) or "0" is dropped.
 */
export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "").replace(/^[01]+/, "").slice(0, 10);
}

export function formatPhone(value: string): string {
  const d = phoneDigits(value);
  if (d.length === 0) return "";
  if (d.length < 4) return `(${d}`;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/** Props for an <input> that formats as the user types. Spread after register(). */
export function phoneInputProps<E extends { target: HTMLInputElement }>(onChange: (e: E) => unknown) {
  return {
    type: "tel" as const,
    inputMode: "tel" as const,
    autoComplete: "tel-national",
    placeholder: "(555) 123-4567",
    onChange: (e: E) => {
      e.target.value = formatPhone(e.target.value);
      return onChange(e);
    },
  };
}
