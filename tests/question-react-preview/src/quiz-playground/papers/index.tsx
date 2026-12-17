import type { DiagramComponentProps, PlaygroundQuestion, PlaygroundSubject } from '../types';
import { CS1033_2024_QUESTIONS } from './cs1033_2024';
import { MT1023_2025_QUESTIONS } from './mt1023_2025';
import { ME1032_2020_QUESTIONS } from './me1032_2020';
import { CE1023_2025_QUESTIONS } from './ce1023_2025';
import { MA1014_2025_QUESTIONS } from './ma1014_2025';
import { MA1014_2022_QUESTIONS } from './ma1014_2022';
import { EE1040_MODEL_QUESTIONS } from './ee1040_model';
import { EE1040_2023_SAMPLE_QUESTIONS } from './ee1040_2023_sample';
import { Cs1033Diagram } from './diagrams/cs1033Diagrams';
import { Mt1023Diagram } from './diagrams/mt1023Diagrams';
import { Me1032Diagram } from './diagrams/me1032Diagrams';
import { Ce1023Diagram } from './diagrams/ce1023Diagrams';
import { Ma1014_2025Diagram } from './diagrams/ma1014_2025Diagrams';
import { Ma1014_2022Diagram } from './diagrams/ma1014_2022Diagrams';
import { Ee1040ModelDiagram } from './diagrams/ee1040ModelDiagrams';
import { Ee1040SampleDiagram } from './diagrams/ee1040SampleDiagrams';

export const PLAYGROUND_SUBJECTS: PlaygroundSubject[] = [
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    semester: 'Semester 1',
    subtitle: 'Flowcharts, 3-column pseudocode, Python tracing, recursion, ADTs, sorting, linked lists & architecture',
    hex: '#9D62FF',
    softHex: '#F5F0FF',
    papers: [
      {
        id: 'cs1033_2024',
        year: '2024',
        batch: '23 Batch',
        title: 'CS1033 Programming Fundamentals (23 Batch · Nov 2024)',
        duration: '2h',
        sectionSummary: '80 MCQs'
      }
    ]
  },
  {
    id: 'mat-sci',
    code: 'MT1023',
    name: 'Properties of Materials',
    semester: 'Semester 1',
    subtitle: 'Ashby charts, crystal planes & Bravais lattices, bonding, conductors, semiconductors & mechanical behavior',
    hex: '#15B441',
    softHex: '#EAFAEE',
    papers: [
      {
        id: 'mt1023_2025',
        year: '2025',
        batch: '24 Batch',
        title: 'MT1023 Properties of Materials (24 Batch · July 2025)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      }
    ]
  },
  {
    id: 'mechanics',
    code: 'ME1032',
    name: 'Mechanics',
    semester: 'Semester 1',
    subtitle: 'Statics MCQs (centroids, beams, BMD curves, trusses) & Dynamics structured essays (mechanisms, vibrations)',
    hex: '#D7A613',
    softHex: '#FFFCF4',
    papers: [
      {
        id: 'me1032_2020',
        year: '2020',
        batch: '19 Batch',
        title: 'ME1032 Statics & Dynamics (19 Batch · 2020)',
        duration: '3h',
        sectionSummary: '20 MCQs + 3 Structured'
      }
    ]
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    semester: 'Semester 1',
    subtitle: 'Manometry, curved gates, buoyancy stability, siphons, moving vanes & centrifugal pump curves',
    hex: '#2563EB',
    softHex: '#DAE2FF',
    papers: [
      {
        id: 'ce1023_2025',
        year: '2025',
        batch: '24 Batch',
        title: 'CE1023 Fluid Mechanics (24 Batch · July 2025)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      }
    ]
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    semester: 'Semester 1',
    subtitle: 'Linear algebra, real analysis, improper integrals, Beta/Gamma functions, ODEs & 6-option KaTeX grids',
    hex: '#E55F45',
    softHex: '#FFF1EE',
    papers: [
      {
        id: 'ma1014_2025',
        year: '2025',
        batch: '24 Batch',
        title: 'MA1014 Mathematics (24 Batch · July 2025)',
        duration: '3h',
        sectionSummary: '6 Structured + 40 MCQs'
      },
      {
        id: 'ma1014_2022',
        year: '2022',
        batch: '20 Batch',
        title: 'MA1014 Mathematics (20 Batch · Jan 2022)',
        duration: '3h',
        sectionSummary: '9 Structured'
      }
    ]
  },
  {
    id: 'electrical',
    code: 'EE1040',
    name: 'Electrical Fundamentals',
    semester: 'Semester 1',
    subtitle: 'DC/AC networks, phasors, waveforms, resonance, Sri Lanka grid systems & 3-phase unbalanced loads',
    hex: '#0284C7',
    softHex: '#E0F2FE',
    papers: [
      {
        id: 'ee1040_model',
        year: 'Model',
        batch: 'Model Paper',
        title: 'EE1040 Electrical Fundamentals (Model Paper)',
        duration: '2h',
        sectionSummary: '35 MCQs + 1 Structured'
      },
      {
        id: 'ee1040_2023_sample',
        year: '2023',
        batch: '2023 Intake',
        title: 'EE1040 Sample Questions (2023 Intake)',
        duration: '1h',
        sectionSummary: '10 MCQs + 1 Structured'
      }
    ]
  }
];

export const PLAYGROUND_BANK: Record<string, PlaygroundQuestion[]> = {
  cs1033_2024: CS1033_2024_QUESTIONS,
  mt1023_2025: MT1023_2025_QUESTIONS,
  me1032_2020: ME1032_2020_QUESTIONS,
  ce1023_2025: CE1023_2025_QUESTIONS,
  ma1014_2025: MA1014_2025_QUESTIONS,
  ma1014_2022: MA1014_2022_QUESTIONS,
  ee1040_model: EE1040_MODEL_QUESTIONS,
  ee1040_2023_sample: EE1040_2023_SAMPLE_QUESTIONS
};

export function PaperDiagram({ id, size = 'question' }: DiagramComponentProps) {
  if (!id) return null;
  if (id.startsWith('cs23-')) return <Cs1033Diagram id={id} size={size} />;
  if (id.startsWith('mt24-')) return <Mt1023Diagram id={id} size={size} />;
  if (id.startsWith('me19-')) return <Me1032Diagram id={id} size={size} />;
  if (id.startsWith('ce24-')) return <Ce1023Diagram id={id} size={size} />;
  if (id.startsWith('ma24-')) return <Ma1014_2025Diagram id={id} size={size} />;
  if (id.startsWith('ma20-')) return <Ma1014_2022Diagram id={id} size={size} />;
  if (id.startsWith('eemod-')) return <Ee1040ModelDiagram id={id} size={size} />;
  if (id.startsWith('ee23s-')) return <Ee1040SampleDiagram id={id} size={size} />;
  return null;
}
