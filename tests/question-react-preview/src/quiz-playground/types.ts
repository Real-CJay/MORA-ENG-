export type DiagramId = string;

export interface PlaygroundPaper {
  id: string;
  year: string;
  batch: string;
  title: string;
  duration: string;
  sectionSummary?: string;
}

export interface PlaygroundSubject {
  id: 'mat-sci' | 'mechanics' | 'fluid' | 'cs' | 'math' | 'electrical';
  code: string;
  name: string;
  semester: string;
  subtitle: string;
  hex: string;
  softHex: string;
  papers: PlaygroundPaper[];
}

export interface PseudoColumn {
  label: string;
  code: string;
}

export interface DataTableSpec {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ExtraDiagramSpec {
  id: DiagramId;
  label: string;
  alt?: string;
}

export interface StructuredSubPart {
  label: string;
  marks?: string;
  text?: string;
  diagram?: DiagramId;
  diagramLabel?: string;
  diagramAlt?: string;
  givenData?: string[];
  dataTable?: DataTableSpec;
  children?: StructuredSubPart[];
}

export interface PlaygroundQuestion {
  id: string;
  numberLabel?: string;
  year: string;
  unit?: string;
  section?: string;
  layoutTag: string;
  kind?: 'mcq' | 'structured';
  marks?: string;
  text: string;
  code?: string;
  expressionBox?: string;
  diagram?: DiagramId;
  diagramLabel?: string;
  diagramAlt?: string;
  extraDiagrams?: ExtraDiagramSpec[];
  optDiagrams?: Array<DiagramId | null>;
  sharedGroupId?: string;
  sharedTitle?: string;
  sharedContext?: string;
  sharedCode?: string;
  givenData?: string[];
  pseudoTable?: PseudoColumn[];
  dataTable?: DataTableSpec;
  subParts?: StructuredSubPart[];
  opts: string[];
  ans: number;
  hints?: [string, string, string];
  exp: string;
}

export interface DiagramComponentProps {
  id: DiagramId;
  size?: 'question' | 'compact' | 'large' | 'option';
}
