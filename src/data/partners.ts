export type Partner = {
  id: string;
  name: string;
  short: string;
  sector: string;
  /** Drop a logo file into public/partners/ and set e.g. "partners/pkf.svg" */
  logoUrl?: string;
};

export const partners: Partner[] = [
  { id: "pkf", name: "PKF Tajikistan", short: "PKF", sector: "Аудит и консалтинг" },
  { id: "alif", name: "Алиф Банк", short: "alif", sector: "Банковский сектор" },
  { id: "eskhata", name: "Банк Эсхата", short: "Эсхата", sector: "Банковский сектор" },
  { id: "orien", name: "Ориёнбанк", short: "Ориёнбанк", sector: "Банковский сектор" },
  { id: "spitamen", name: "Спитамен Банк", short: "Спитамен", sector: "Банковский сектор" },
  { id: "tcell", name: "Tcell", short: "Tcell", sector: "Телеком" },
];
