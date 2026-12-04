export type PaymentMethodItem = {
  methodName: string;
  accountNumber: string;
  accountHolder?: string | null;
};

export function formatPaymentMethodsAccountInfo(
  methods: PaymentMethodItem[],
): string {
  const cleaned = methods
    .map((m) => ({
      methodName: m.methodName.trim(),
      accountNumber: m.accountNumber.trim(),
      accountHolder: m.accountHolder?.trim() || null,
    }))
    .filter((m) => m.methodName.length > 0 && m.accountNumber.length > 0);

  if (cleaned.length === 0) return "";

  return cleaned
    .map((m) => {
      const holderSuffix = m.accountHolder ? ` (${m.accountHolder})` : "";
      return `• ${m.methodName}: ${m.accountNumber}${holderSuffix}`;
    })
    .join("\n");
}

export function parsePaymentMethodsAccountInfo(
  raw: string | null | undefined,
): PaymentMethodItem[] {
  if (!raw?.trim()) return [];

  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const parsed: PaymentMethodItem[] = [];

  for (const line of lines) {
    const clean = line.replace(/^[•\-*]\s*/, "").trim();
    const colonIdx = clean.indexOf(":");
    if (colonIdx > 0) {
      const methodName = clean.slice(0, colonIdx).trim();
      const rest = clean.slice(colonIdx + 1).trim();
      const holderMatch = rest.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
      if (holderMatch && holderMatch[1]) {
        parsed.push({
          methodName,
          accountNumber: holderMatch[1].trim(),
          accountHolder: holderMatch[2]?.trim() || null,
        });
      } else {
        parsed.push({
          methodName,
          accountNumber: rest,
          accountHolder: null,
        });
      }
      continue;
    }

    parsed.push({
      methodName: "Account",
      accountNumber: clean,
      accountHolder: null,
    });
  }

  return parsed;
}
