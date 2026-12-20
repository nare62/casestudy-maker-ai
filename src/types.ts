export type Section = { id: string; title: string; content: string }
export type CaseStudy = { id: string; title: string; topic: string; subject: string; level: string; pages: number; style: string; sections: Section[]; updated_at?: string }
