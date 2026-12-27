// In a population of 10,000, whole percentage point changes in prevalence
// and test performance give exact whole-person counts in all four cells.
export function diagnosticTable(
  prevalence: number,
  sensitivity: number,
  specificity: number,
) {
  const affected = 100 * prevalence;
  const unaffected = 10000 - affected;
  const tp = prevalence * sensitivity;
  const tn = (100 - prevalence) * specificity;
  const fp = unaffected - tn;
  const fn = affected - tp;
  return {
    tp,
    fp,
    tn,
    fn,
    affected,
    unaffected,
    ppv: tp + fp ? tp / (tp + fp) : null,
    npv: tn + fn ? tn / (tn + fn) : null,
  };
}
