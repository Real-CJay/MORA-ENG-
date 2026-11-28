import samples from './tsx-questions.json';

export type Block =
  | { type: 'text'; value: string }
  | { type: 'math'; latex: string }
  | { type: 'code'; language: string; value: string }
  | { type: 'table'; rows: string[][] }
  | { type: 'image'; assetId: string };
export type Pair = { leftId: string; rightId: string };
export type Response = string | string[] | Pair[] | null;
type Mode = 'single' | 'multiple' | 'numeric' | 'text' | 'matching' | 'self_mark' | 'manual';
type Type = 'mcq' | 'multi_select' | 'numeric' | 'short_answer' | 'structured' | 'written' | 'code_output' | 'matching' | 'image_based';
type Item = { id: string; body: Block[] };

export type Question = {
  id: string;
  title: string;
  subject: string;
  unit: number;
  year: string;
  type: Type;
  body: Block[];
  options?: { label: string; body: Block[] }[];
  answer: { mode: Mode; value: Response | number | number[]; matchMode?: 'all' | 'any'; tolerance?: number; toleranceType?: 'absolute'; orderedMatch?: boolean };
  matching?: { left: Item[]; right: Item[]; allowReuse?: boolean };
  fields?: { label: string; unit?: string }[];
  explanation: Block[];
  hints?: string[];
  visual?: unknown;
};

export const questions = samples as Question[];

// Preview visuals are outside the current V2 pack format.
export const fixturePack = {
  schemaVersion: 2,
  subject: '__sample_tsx',
  bucket: 'pastPaper',
  images: {
    flowchart: { src: 'tsx-flowchart.svg', alt: 'Synthetic algorithm flowchart' },
    branching_flowchart: { src: 'tsx-branching-flowchart.svg', alt: 'Synthetic branching flowchart with a loop' }
  },
  questions: questions.map(({ title, subject, fields, visual, ...record }) => record)
};
