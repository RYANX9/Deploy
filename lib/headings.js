export function headingId(text, index) {
  const slug = text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
  return `section-${index}-${slug || "details"}`;
}
