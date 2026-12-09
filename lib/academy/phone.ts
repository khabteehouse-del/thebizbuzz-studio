/**
 * Turn what a person typed into plain digits with the country code, or null.
 * 0313 3330908 -> 923133330908, +92 313 3330908 -> 923133330908.
 * Other countries: anything with 8 to 15 digits is kept as typed.
 */
export function normalizePhone(input: string): string | null {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0") && d.length === 11) d = "92" + d.slice(1);
  if (d.length < 8 || d.length > 15) return null;
  return d;
}
