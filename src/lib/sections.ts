/**
 * Single source of truth for section ids, numbering and navigation.
 * `nav: true` puts the section in the desktop navbar; the mobile menu shows all.
 */
export const sections = [
  { id: "about", index: "01", title: "About", nav: true },
  { id: "experience", index: "02", title: "Experience", nav: true },
  { id: "stack", index: "03", title: "Stack", nav: true },
  { id: "projects", index: "04", title: "Projects", nav: true },
  { id: "education", index: "05", title: "Education", nav: true },
  { id: "mentoring", index: "06", title: "Mentoring", nav: false },
  { id: "certifications", index: "07", title: "Certifications", nav: false },
  { id: "contact", index: "08", title: "Contact", nav: true },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function getSection(id: SectionId) {
  const section = sections.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown section: ${id}`);
  return section;
}
