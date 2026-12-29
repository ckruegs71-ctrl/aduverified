export type PaymentMode = "amortizing" | "interest-only";

export type PaymentCalculatorInput = {
  loanAmount: string;
  annualRatePercent: string;
  termYears: string;
  mode: PaymentMode;
  monthlyRent: string;
  vacancyPercent: string;
  monthlyCosts: string;
};

export type PaymentCalculatorSuccess = {
  ok: true;
  loanAmount: number;
  annualRatePercent: number;
  termYears: number;
  mode: PaymentMode;
  numberOfPayments: number;
  monthlyPayment: number;
  totalOfPayments: number;
  totalInterest: number;
  rentEntered: boolean;
  grossRent: number;
  vacancyPercent: number;
  rentAfterVacancy: number;
  monthlyCosts: number;
  monthlyCashFlow: number | null;
};

export type PaymentCalculatorFailure = {
  ok: false;
  errors: string[];
};

export type PaymentCalculatorResult =
  | PaymentCalculatorSuccess
  | PaymentCalculatorFailure;

/** Example figures only. Not a current rate, a quote, or a market rent. */
export const PAYMENT_CALCULATOR_EXAMPLES: PaymentCalculatorInput = {
  loanAmount: "200000",
  annualRatePercent: "6.5",
  termYears: "30",
  mode: "amortizing",
  monthlyRent: "1800",
  vacancyPercent: "8",
  monthlyCosts: "250",
};

function parseAmount(
  raw: string,
  label: string,
  errors: string[],
  { required, allowZero }: { required: boolean; allowZero: boolean },
): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (required) errors.push(`${label} is required.`);
    return required ? null : 0;
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    errors.push(`${label} must be a number.`);
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    errors.push(`${label} must be a number.`);
    return null;
  }
  if (value < 0) {
    errors.push(`${label} cannot be negative.`);
    return null;
  }
  if (!allowZero && value === 0) {
    errors.push(`${label} must be greater than zero.`);
    return null;
  }
  return value;
}

function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Fully amortizing payment:
 *   M = P * r * (1+r)^n / ((1+r)^n - 1)
 * where r is the monthly rate (annual rate / 12) and n is the number of months.
 * A zero rate is principal divided by the number of months.
 * Interest-only payment is principal times the monthly rate; principal is unchanged.
 */
export function monthlyLoanPayment(
  principal: number,
  annualRatePercent: number,
  termYears: number,
  mode: PaymentMode,
): number {
  const n = termYears * 12;
  const monthlyRate = annualRatePercent / 100 / 12;
  if (principal === 0) return 0;
  if (mode === "interest-only") return principal * monthlyRate;
  if (monthlyRate === 0) return principal / n;
  const factor = (1 + monthlyRate) ** n;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function calculatePayment(
  input: PaymentCalculatorInput,
): PaymentCalculatorResult {
  const errors: string[] = [];

  const loanAmount = parseAmount(input.loanAmount, "Loan amount", errors, {
    required: true,
    allowZero: true,
  });
  const annualRatePercent = parseAmount(
    input.annualRatePercent,
    "Annual interest rate",
    errors,
    { required: true, allowZero: true },
  );
  const termYears = parseAmount(input.termYears, "Term in years", errors, {
    required: true,
    allowZero: false,
  });

  const rentBlank = input.monthlyRent.trim() === "";
  const monthlyRent = parseAmount(input.monthlyRent, "Monthly rent", errors, {
    required: false,
    allowZero: true,
  });
  const vacancyBlank = input.vacancyPercent.trim() === "";
  const vacancyPercent = parseAmount(
    input.vacancyPercent,
    "Vacancy allowance",
    errors,
    { required: false, allowZero: true },
  );
  const monthlyCosts = parseAmount(
    input.monthlyCosts,
    "Monthly costs",
    errors,
    { required: false, allowZero: true },
  );

  if (termYears !== null && termYears * 12 > 600) {
    errors.push("Term cannot be longer than 50 years.");
  }
  if (annualRatePercent !== null && annualRatePercent > 100) {
    errors.push("Annual interest rate cannot be greater than 100%.");
  }
  if (vacancyPercent !== null && vacancyPercent > 100) {
    errors.push("Vacancy allowance cannot be greater than 100%.");
  }
  if (!rentBlank && vacancyBlank) {
    errors.push("Enter a vacancy allowance, or 0 if you want none.");
  }
  if (rentBlank && !vacancyBlank) {
    errors.push("Enter monthly rent if you enter a vacancy allowance.");
  }

  if (
    errors.length > 0 ||
    loanAmount === null ||
    annualRatePercent === null ||
    termYears === null ||
    monthlyRent === null ||
    vacancyPercent === null ||
    monthlyCosts === null
  ) {
    return { ok: false, errors };
  }

  const numberOfPayments = termYears * 12;
  const rawPayment = monthlyLoanPayment(
    loanAmount,
    annualRatePercent,
    termYears,
    input.mode,
  );
  const monthlyPayment = roundCents(rawPayment);
  const totalOfPayments = roundCents(monthlyPayment * numberOfPayments);
  const totalInterest =
    input.mode === "interest-only"
      ? totalOfPayments
      : roundCents(totalOfPayments - loanAmount);

  const rentEntered = !rentBlank;
  const rentAfterVacancy = rentEntered
    ? roundCents(monthlyRent * (1 - vacancyPercent / 100))
    : 0;
  const monthlyCashFlow = rentEntered
    ? roundCents(rentAfterVacancy - monthlyCosts - monthlyPayment)
    : null;

  return {
    ok: true,
    loanAmount,
    annualRatePercent,
    termYears,
    mode: input.mode,
    numberOfPayments,
    monthlyPayment,
    totalOfPayments,
    totalInterest: Math.max(0, totalInterest),
    rentEntered,
    grossRent: monthlyRent,
    vacancyPercent,
    rentAfterVacancy,
    monthlyCosts,
    monthlyCashFlow,
  };
}
