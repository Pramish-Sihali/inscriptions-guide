// One researched story. The field meanings are in INSTRUCTIONS.md, "The story record".

export type Source = { name: string; url: string };

export type Story = {
  id: string;
  title: string;
  place: string;
  district: string;
  summary: string;
  /** What is told, worded as legend. */
  legend: string;
  /** What is recorded. */
  facts: string[];
  sources: Source[];
  /** The public film on the Inscriptions channel. Left out when there is none. */
  videoUrl?: string;
};
