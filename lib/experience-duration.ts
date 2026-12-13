export const CAREER_START_YEAR = 2025;
export const CAREER_START_MONTH = 2; // February 2025

/**
 * Calculates elapsed calendar months from the career start month (inclusive of
 * the start year/month as 0) to the given reference date. Never returns < 0.
 */
export function getElapsedCareerMonths(
  referenceDate: Date = new Date(),
  startYear: number = CAREER_START_YEAR,
  startMonth: number = CAREER_START_MONTH,
): number {
  if (Number.isNaN(referenceDate.getTime())) {
    return 0;
  }

  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth() + 1;
  const elapsedMonths =
    (currentYear - startYear) * 12 + (currentMonth - startMonth);

  return Math.max(0, elapsedMonths);
}

/**
 * Formats elapsed career duration in years with one decimal place (e.g. "1.8+").
 */
export function formatExperienceYears(
  referenceDate: Date = new Date(),
  startYear: number = CAREER_START_YEAR,
  startMonth: number = CAREER_START_MONTH,
): string {
  const months = getElapsedCareerMonths(referenceDate, startYear, startMonth);
  const years = months / 12;
  return `${years.toFixed(1)}+`;
}
