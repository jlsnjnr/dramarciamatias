export const NAV_SECTION_IDS = [
  "sobre",
  "areas",
  "diferenciais",
  "contato",
] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

const NAV_SECTION_SET = new Set<string>(NAV_SECTION_IDS);

export function isNavSectionId(value: string): value is NavSectionId {
  return NAV_SECTION_SET.has(value);
}

export function sectionPath(id: NavSectionId): string {
  return `/${id}`;
}
