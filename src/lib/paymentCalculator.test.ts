import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculatePayment,
  monthlyLoanPayment,
  PAYMENT_CALCULATOR_EXAMPLES,
} from "./paymentCalculator.ts";

describe("monthlyLoanPayment", () => {
  it("matches a standard 30-year amortizing payment", () => {
    const payment = monthlyLoanPayment(200_000, 6, 30, "amortizing");
    assert.equal(Math.round(payment * 100) / 100, 1199.1);
  });

  it("divides principal by months when the rate is zero", () => {
    assert.equal(monthlyLoanPayment(120_000, 0, 10, "amortizing"), 1000);
  });

  it("returns zero when the loan amount is zero", () => {
    assert.equal(monthlyLoanPayment(0, 6.5, 30, "amortizing"), 0);
    assert.equal(monthlyLoanPayment(0, 6.5, 30, "interest-only"), 0);
  });

  it("computes interest-only as principal times the monthly rate", () => {
    const payment = monthlyLoanPayment(200_000, 6, 30, "interest-only");
    assert.equal(payment, 1000);
  });
});

describe("calculatePayment", () => {
  it("calculates the labeled example inputs", () => {
    const result = calculatePayment(PAYMENT_CALCULATOR_EXAMPLES);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.monthlyPayment, 1264.14);
    assert.equal(result.numberOfPayments, 360);
    assert.equal(result.rentAfterVacancy, 1656);
    assert.equal(result.monthlyCashFlow, 141.86);
  });

  it("treats a zero loan as a zero payment", () => {
    const result = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      loanAmount: "0",
      monthlyRent: "",
      vacancyPercent: "",
      monthlyCosts: "",
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.monthlyPayment, 0);
    assert.equal(result.totalInterest, 0);
    assert.equal(result.monthlyCashFlow, null);
  });

  it("treats a zero rate as principal divided by the term", () => {
    const result = calculatePayment({
      loanAmount: "120000",
      annualRatePercent: "0",
      termYears: "10",
      mode: "amortizing",
      monthlyRent: "",
      vacancyPercent: "",
      monthlyCosts: "0",
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.monthlyPayment, 1000);
    assert.equal(result.totalInterest, 0);
  });

  it("rejects blank, negative, and non-numeric required fields", () => {
    const blank = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      loanAmount: "",
    });
    assert.equal(blank.ok, false);

    const negative = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      annualRatePercent: "-1",
    });
    assert.equal(negative.ok, false);

    const words = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      termYears: "thirty",
    });
    assert.equal(words.ok, false);
  });

  it("rejects a zero term and a vacancy above 100", () => {
    const term = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      termYears: "0",
    });
    assert.equal(term.ok, false);

    const vacancy = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      vacancyPercent: "120",
    });
    assert.equal(vacancy.ok, false);
  });

  it("requires vacancy when rent is entered, and rent when vacancy is entered", () => {
    const rentOnly = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      vacancyPercent: "",
    });
    assert.equal(rentOnly.ok, false);

    const vacancyOnly = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      monthlyRent: "",
    });
    assert.equal(vacancyOnly.ok, false);
  });

  it("allows zero rent and zero vacancy", () => {
    const result = calculatePayment({
      ...PAYMENT_CALCULATOR_EXAMPLES,
      monthlyRent: "0",
      vacancyPercent: "0",
      monthlyCosts: "0",
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.rentAfterVacancy, 0);
    assert.equal(result.monthlyCashFlow, -result.monthlyPayment);
  });
});
