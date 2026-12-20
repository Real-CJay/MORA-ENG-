import type { DiagramComponentProps, PlaygroundQuestion, PlaygroundSubject } from '../types';
import { CS1033_2025_QUESTIONS } from './cs1033_2025';
import { CS1033_2024_QUESTIONS } from './cs1033_2024';
import { CS1033_2023_QUESTIONS } from './cs1033_2023';
import { CS1033_2022_B21_QUESTIONS } from './cs1033_2022_b21';
import { CS1033_2022_QUESTIONS } from './cs1033_2022';
import { CS1033_2020_QUESTIONS } from './cs1033_2020';
import { CS1033_2019_QUESTIONS } from './cs1033_2019';
import { CS1033_2018_QUESTIONS } from './cs1033_2018';
import { CS1033_2017_QUESTIONS } from './cs1033_2017';
import { CS1033_2016_QUESTIONS } from './cs1033_2016';
import { CS1033_2015_QUESTIONS } from './cs1033_2015';
import { CS1033_2014_QUESTIONS } from './cs1033_2014';
import { MT1023_2025_QUESTIONS } from './mt1023_2025';
import { MT1023_2024_QUESTIONS } from './mt1023_2024';
import { MT1023_2023_QUESTIONS } from './mt1023_2023';
import { MT1023_2022_B21_QUESTIONS } from './mt1023_2022_b21';
import { MT1023_2022_QUESTIONS } from './mt1023_2022';
import { MT1023_2020_QUESTIONS } from './mt1023_2020';
import { MT1023_2019_QUESTIONS } from './mt1023_2019';
import { MT1023_2018_QUESTIONS } from './mt1023_2018';
import { MT1023_2017_QUESTIONS } from './mt1023_2017';
import { MT1023_2016_QUESTIONS } from './mt1023_2016';
import { MT1023_2015_QUESTIONS } from './mt1023_2015';
import { MT1023_2014_QUESTIONS } from './mt1023_2014';
import { ME1032_2020_QUESTIONS } from './me1032_2020';
import { ME1032_2019_QUESTIONS } from './me1032_2019';
import { ME1032_2018_QUESTIONS } from './me1032_2018';
import { ME1032_2017_QUESTIONS } from './me1032_2017';
import { ME1032_2016_QUESTIONS } from './me1032_2016';
import { ME1032_2015_QUESTIONS } from './me1032_2015';
import { ME1032_2014_QUESTIONS } from './me1032_2014';
import { CE1023_2025_QUESTIONS } from './ce1023_2025';
import { CE1023_2022_QUESTIONS } from './ce1023_2022';
import { CE1023_2019_QUESTIONS } from './ce1023_2019';
import { CE1023_2017_QUESTIONS } from './ce1023_2017';
import { CE1023_2016_QUESTIONS } from './ce1023_2016';
import { CE1023_2015_QUESTIONS } from './ce1023_2015';
import { CE1023_2014_QUESTIONS } from './ce1023_2014';
import { MA1014_2025_QUESTIONS } from './ma1014_2025';
import { MA1014_2024_QUESTIONS } from './ma1014_2024';
import { MA1014_2023_QUESTIONS } from './ma1014_2023';
import { MA1014_2022_B21_QUESTIONS } from './ma1014_2022_b21';
import { MA1014_2022_QUESTIONS } from './ma1014_2022';
import { MA1014_2020_QUESTIONS } from './ma1014_2020';
import { MA1014_2019_QUESTIONS } from './ma1014_2019';
import { MA1014_2018_QUESTIONS } from './ma1014_2018';
import { MA1014_2017_QUESTIONS } from './ma1014_2017';
import { MA1014_2016_QUESTIONS } from './ma1014_2016';
import { MA1014_2015_QUESTIONS } from './ma1014_2015';
import { MA1014_2014_QUESTIONS } from './ma1014_2014';
import { MA1014_MODEL_QUESTIONS } from './ma1014_model';
import { EE1040_MODEL_QUESTIONS } from './ee1040_model';
import { EE1040_2023_SAMPLE_QUESTIONS } from './ee1040_2023_sample';
import { EE1040_2019_QUESTIONS } from './ee1040_2019';
import { EE1040_2017_QUESTIONS } from './ee1040_2017';
import { EE1040_2016_QUESTIONS } from './ee1040_2016';
import { EE1040_2015_QUESTIONS } from './ee1040_2015';
import { EE1040_2014_QUESTIONS } from './ee1040_2014';
import { Cs1033_2025Diagram } from './diagrams/cs1033_2025Diagrams';
import { Cs1033Diagram } from './diagrams/cs1033Diagrams';
import { Cs1033_2023Diagram } from './diagrams/cs1033_2023Diagrams';
import { Cs1033_2022_b21Diagram } from './diagrams/cs1033_2022_b21Diagrams';
import { Cs1033_2022Diagram } from './diagrams/cs1033_2022Diagrams';
import { Cs1033_2020Diagram } from './diagrams/cs1033_2020Diagrams';
import { Cs1033_2019Diagram } from './diagrams/cs1033_2019Diagrams';
import { Cs1033_2018Diagram } from './diagrams/cs1033_2018Diagrams';
import { Cs1033_2017Diagram } from './diagrams/cs1033_2017Diagrams';
import { Cs1033_2016Diagram } from './diagrams/cs1033_2016Diagrams';
import { Cs1033_2015Diagram } from './diagrams/cs1033_2015Diagrams';
import { Mt1023Diagram } from './diagrams/mt1023Diagrams';
import { Mt1023_2024Diagram } from './diagrams/mt1023_2024Diagrams';
import { Mt1023_2023Diagram } from './diagrams/mt1023_2023Diagrams';
import { Mt1023_2022_b21Diagram } from './diagrams/mt1023_2022_b21Diagrams';
import { Mt1023_2022Diagram } from './diagrams/mt1023_2022Diagrams';
import { Mt1023_2020Diagram } from './diagrams/mt1023_2020Diagrams';
import { Mt1023_2019Diagram } from './diagrams/mt1023_2019Diagrams';
import { Mt1023_2018Diagram } from './diagrams/mt1023_2018Diagrams';
import { Mt1023_2017Diagram } from './diagrams/mt1023_2017Diagrams';
import { Mt1023_2016Diagram } from './diagrams/mt1023_2016Diagrams';
import { Mt1023_2015Diagram } from './diagrams/mt1023_2015Diagrams';
import { Mt1023_2014Diagram } from './diagrams/mt1023_2014Diagrams';
import { Me1032Diagram } from './diagrams/me1032Diagrams';
import { Me1032_2019Diagram } from './diagrams/me1032_2019Diagrams';
import { Me1032_2018Diagram } from './diagrams/me1032_2018Diagrams';
import { Me1032_2017Diagram } from './diagrams/me1032_2017Diagrams';
import { Me1032_2016Diagram } from './diagrams/me1032_2016Diagrams';
import { Me1032_2015Diagram } from './diagrams/me1032_2015Diagrams';
import { Me1032_2014Diagram } from './diagrams/me1032_2014Diagrams';
import { Ce1023Diagram } from './diagrams/ce1023Diagrams';
import { Ce1023_2022Diagram } from './diagrams/ce1023_2022Diagrams';
import { Ce1023_2019Diagram } from './diagrams/ce1023_2019Diagrams';
import { Ce1023_2017Diagram } from './diagrams/ce1023_2017Diagrams';
import { Ce1023_2016Diagram } from './diagrams/ce1023_2016Diagrams';
import { Ce1023_2015Diagram } from './diagrams/ce1023_2015Diagrams';
import { Ce1023_2014Diagram } from './diagrams/ce1023_2014Diagrams';
import { Ma1014_2025Diagram } from './diagrams/ma1014_2025Diagrams';
import { Ma1014_2022Diagram } from './diagrams/ma1014_2022Diagrams';
import { Ee1040ModelDiagram } from './diagrams/ee1040ModelDiagrams';
import { Ee1040SampleDiagram } from './diagrams/ee1040SampleDiagrams';
import { Ee1040_2019Diagram } from './diagrams/ee1040_2019Diagrams';
import { Ee1040_2017Diagram } from './diagrams/ee1040_2017Diagrams';
import { Ee1040_2016Diagram } from './diagrams/ee1040_2016Diagrams';
import { Ee1040_2015Diagram } from './diagrams/ee1040_2015Diagrams';
import { Ee1040_2014Diagram } from './diagrams/ee1040_2014Diagrams';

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
        id: 'cs1033_2025',
        year: '2025',
        batch: '24 Batch',
        title: 'CS1033 Programming Fundamentals (24 Batch · July 2025)',
        duration: '2h',
        sectionSummary: '80 MCQs'
      },
      {
        id: 'cs1033_2024',
        year: '2024',
        batch: '23 Batch',
        title: 'CS1033 Programming Fundamentals (23 Batch · Nov 2024)',
        duration: '2h',
        sectionSummary: '80 MCQs'
      },
      {
        id: 'cs1033_2023',
        year: '2023',
        batch: '22 Batch',
        title: 'CS1033 Programming Fundamentals (22 Batch · Sep 2023)',
        duration: '3h',
        sectionSummary: '80 MCQs'
      },
      {
        id: 'cs1033_2022_b21',
        year: '2022 Dec',
        batch: '21 Batch',
        title: 'CS1033 Programming Fundamentals (21 Batch · Dec 2022)',
        duration: '3h',
        sectionSummary: '90 MCQs'
      },
      {
        id: 'cs1033_2022',
        year: '2022 Jan',
        batch: '20 Batch',
        title: 'CS1033 Programming Fundamentals (20 Batch · Jan 2022)',
        duration: '3h',
        sectionSummary: '38 MCQs + 52 Short Answer'
      },
      {
        id: 'cs1033_2020',
        year: '2020',
        batch: '19 Batch',
        title: 'CS1032 Programming Fundamentals (19 Batch · Sep 2020)',
        duration: '3h',
        sectionSummary: '27 MCQs + 63 Short Answer'
      },
      {
        id: 'cs1033_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'CS1032 Programming Fundamentals (18 Batch · June 2019)',
        duration: '3h',
        sectionSummary: '28 MCQs + 52 Short Answer'
      },
      {
        id: 'cs1033_2018',
        year: '2018',
        batch: '17 Batch',
        title: 'CS1032 Programming Fundamentals (17 Batch · June 2018)',
        duration: '3h',
        sectionSummary: '35 MCQs + 45 Short Answer'
      },
      {
        id: 'cs1033_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'CS1032 Programming Fundamentals (16 Batch · May 2017)',
        duration: '3h',
        sectionSummary: '41 MCQs + 39 Short Answer'
      },
      {
        id: 'cs1033_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'CS1032 Programming Fundamentals (15 Batch · June 2016)',
        duration: '3h',
        sectionSummary: '48 MCQs + 32 Short Answer'
      },
      {
        id: 'cs1033_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'CS1032 Programming Fundamentals (14 Batch · June 2015)',
        duration: '3h',
        sectionSummary: '44 MCQs + 36 Short Answer'
      },
      {
        id: 'cs1033_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'CS1032 Programming Fundamentals (13 Batch · Aug 2014)',
        duration: '3h',
        sectionSummary: '43 MCQs + 19 Structured'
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
      },
      {
        id: 'mt1023_2024',
        year: '2024',
        batch: '23 Batch',
        title: 'MT1023 Properties of Materials (23 Batch · Nov 2024)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2023',
        year: '2023',
        batch: '22 Batch',
        title: 'MT1023 Properties of Materials (22 Batch · Sept 2023)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2022_b21',
        year: '2022 Dec',
        batch: '21 Batch',
        title: 'MT1023 Properties of Materials (21 Batch · 2022)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2022',
        year: '2022 Jan',
        batch: '20 Batch',
        title: 'MT1023 Properties of Materials (20 Batch · Jan 2022)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2020',
        year: '2020',
        batch: '19 Batch',
        title: 'MT1022 Properties of Materials (19 Batch · Sept 2020)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'MT1022 Properties of Materials (18 Batch · June 2019)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2018',
        year: '2018',
        batch: '17 Batch',
        title: 'MT1022 Properties of Materials (17 Batch · July 2018)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'MT1022 Properties of Materials (16 Batch · May 2017)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'MT1022 Properties of Materials (15 Batch · 2016)',
        duration: '2h',
        sectionSummary: '60 MCQs'
      },
      {
        id: 'mt1023_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'MT1022 Properties of Materials (14 Batch · June 2015)',
        duration: '2h',
        sectionSummary: '50 MCQs + 8 Structured'
      },
      {
        id: 'mt1023_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'MT1022 Properties of Materials (13 Batch · Aug 2014)',
        duration: '2h',
        sectionSummary: '50 MCQs'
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
      },
      {
        id: 'me1032_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'ME1032 Statics & Dynamics (18 Batch · 2019)',
        duration: '3h',
        sectionSummary: '20 MCQs + 3 Structured'
      },
      {
        id: 'me1032_2018',
        year: '2018',
        batch: '17 Batch',
        title: 'ME1032 Dynamics (17 Batch · 2018)',
        duration: '1.5h',
        sectionSummary: '3 Structured (Dynamics)'
      },
      {
        id: 'me1032_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'ME1032 Dynamics (16 Batch · 2017)',
        duration: '1.5h',
        sectionSummary: '2 Structured (Dynamics)'
      },
      {
        id: 'me1032_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'ME1032 Statics & Dynamics (15 Batch · June 2016)',
        duration: '2h',
        sectionSummary: '20 MCQs + 3 Structured'
      },
      {
        id: 'me1032_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'ME1032 Statics & Dynamics (14 Batch · June 2015)',
        duration: '2h',
        sectionSummary: '20 MCQs + 3 Structured'
      },
      {
        id: 'me1032_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'ME1032 Statics & Dynamics (13 Batch · 2014)',
        duration: '3h',
        sectionSummary: '20 MCQs + 4 Structured'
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
      },
      {
        id: 'ce1023_2022',
        year: '2022',
        batch: '21 Batch',
        title: 'CE1022 Fluid Mechanics I (21 Batch · Dec 2022)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      },
      {
        id: 'ce1023_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'CE1022 Fluid Mechanics I (18 Batch · June 2019)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      },
      {
        id: 'ce1023_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'CE1022 Fluid Mechanics I (16 Batch · May 2017)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      },
      {
        id: 'ce1023_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'CE1022 Fluid Mechanics I (15 Batch · June 2016)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      },
      {
        id: 'ce1023_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'CE1022 Fluid Mechanics I (14 Batch · June 2015)',
        duration: '2h',
        sectionSummary: '25 MCQs'
      },
      {
        id: 'ce1023_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'CE1022 Fluid Mechanics I (13 Batch · 2014)',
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
        id: 'ma1014_2024',
        year: '2024',
        batch: '23 Batch',
        title: 'MA1014 Mathematics (23 Batch · Nov 2024)',
        duration: '3h',
        sectionSummary: '6 Structured + 40 MCQs'
      },
      {
        id: 'ma1014_2023',
        year: '2023',
        batch: '22 Batch',
        title: 'MA1014 Mathematics (22 Batch · Sept 2023)',
        duration: '3h',
        sectionSummary: '75 MCQs'
      },
      {
        id: 'ma1014_2022_b21',
        year: '2022 Dec',
        batch: '21 Batch',
        title: 'MA1014 Mathematics (21 Batch · Dec 2022)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2022',
        year: '2022 Jan',
        batch: '20 Batch',
        title: 'MA1014 Mathematics (20 Batch · Jan 2022)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2020',
        year: '2020',
        batch: '19 Batch',
        title: 'MA1013 Mathematics (19 Batch · Sept 2020)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'MA1013 Mathematics (18 Batch · June 2019)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2018',
        year: '2018',
        batch: '17 Batch',
        title: 'MA1013 Mathematics (17 Batch · July 2018)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'MA1013 Mathematics (16 Batch · May 2017)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'MA1013 Mathematics (15 Batch · June 2016)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'MA1013 Mathematics (14 Batch · June 2015)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'MA1013 Mathematics (13 Batch · Aug 2014)',
        duration: '3h',
        sectionSummary: '9 Structured'
      },
      {
        id: 'ma1014_model',
        year: 'Model',
        batch: 'Model Paper (22 Batch)',
        title: 'MA1014 Mathematics Model Paper (22 Batch · Sept 2023)',
        duration: '3h',
        sectionSummary: '75 MCQs'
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
      },
      {
        id: 'ee1040_2019',
        year: '2019',
        batch: '18 Batch',
        title: 'EE1012 Electrical Engineering (18 Batch · 2019)',
        duration: '2h',
        sectionSummary: '11 Structured (scan omits Q6, Q7, Q9)'
      },
      {
        id: 'ee1040_2017',
        year: '2017',
        batch: '16 Batch',
        title: 'EE1012 Electrical Engineering (16 Batch · May 2017)',
        duration: '2h',
        sectionSummary: '16 Structured'
      },
      {
        id: 'ee1040_2016',
        year: '2016',
        batch: '15 Batch',
        title: 'EE1012 Electrical Engineering (15 Batch · 2016)',
        duration: '2h',
        sectionSummary: '16 Structured'
      },
      {
        id: 'ee1040_2015',
        year: '2015',
        batch: '14 Batch',
        title: 'EE1012 Electrical Engineering (14 Batch · 2015)',
        duration: '2h',
        sectionSummary: '12 Structured'
      },
      {
        id: 'ee1040_2014',
        year: '2014',
        batch: '13 Batch',
        title: 'EE1012 / EE1013 Electrical Engineering (13 Batch · Aug 2014)',
        duration: '2h',
        sectionSummary: '16 Structured'
      }
    ]
  }
];

export const PLAYGROUND_BANK: Record<string, PlaygroundQuestion[]> = {
  cs1033_2025: CS1033_2025_QUESTIONS,
  cs1033_2024: CS1033_2024_QUESTIONS,
  cs1033_2023: CS1033_2023_QUESTIONS,
  cs1033_2022_b21: CS1033_2022_B21_QUESTIONS,
  cs1033_2022: CS1033_2022_QUESTIONS,
  cs1033_2020: CS1033_2020_QUESTIONS,
  cs1033_2019: CS1033_2019_QUESTIONS,
  cs1033_2018: CS1033_2018_QUESTIONS,
  cs1033_2017: CS1033_2017_QUESTIONS,
  cs1033_2016: CS1033_2016_QUESTIONS,
  cs1033_2015: CS1033_2015_QUESTIONS,
  cs1033_2014: CS1033_2014_QUESTIONS,
  mt1023_2025: MT1023_2025_QUESTIONS,
  mt1023_2024: MT1023_2024_QUESTIONS,
  mt1023_2023: MT1023_2023_QUESTIONS,
  mt1023_2022_b21: MT1023_2022_B21_QUESTIONS,
  mt1023_2022: MT1023_2022_QUESTIONS,
  mt1023_2020: MT1023_2020_QUESTIONS,
  mt1023_2019: MT1023_2019_QUESTIONS,
  mt1023_2018: MT1023_2018_QUESTIONS,
  mt1023_2017: MT1023_2017_QUESTIONS,
  mt1023_2016: MT1023_2016_QUESTIONS,
  mt1023_2015: MT1023_2015_QUESTIONS,
  mt1023_2014: MT1023_2014_QUESTIONS,
  me1032_2020: ME1032_2020_QUESTIONS,
  me1032_2019: ME1032_2019_QUESTIONS,
  me1032_2018: ME1032_2018_QUESTIONS,
  me1032_2017: ME1032_2017_QUESTIONS,
  me1032_2016: ME1032_2016_QUESTIONS,
  me1032_2015: ME1032_2015_QUESTIONS,
  me1032_2014: ME1032_2014_QUESTIONS,
  ce1023_2025: CE1023_2025_QUESTIONS,
  ce1023_2022: CE1023_2022_QUESTIONS,
  ce1023_2019: CE1023_2019_QUESTIONS,
  ce1023_2017: CE1023_2017_QUESTIONS,
  ce1023_2016: CE1023_2016_QUESTIONS,
  ce1023_2015: CE1023_2015_QUESTIONS,
  ce1023_2014: CE1023_2014_QUESTIONS,
  ma1014_2025: MA1014_2025_QUESTIONS,
  ma1014_2024: MA1014_2024_QUESTIONS,
  ma1014_2023: MA1014_2023_QUESTIONS,
  ma1014_2022_b21: MA1014_2022_B21_QUESTIONS,
  ma1014_2022: MA1014_2022_QUESTIONS,
  ma1014_2020: MA1014_2020_QUESTIONS,
  ma1014_2019: MA1014_2019_QUESTIONS,
  ma1014_2018: MA1014_2018_QUESTIONS,
  ma1014_2017: MA1014_2017_QUESTIONS,
  ma1014_2016: MA1014_2016_QUESTIONS,
  ma1014_2015: MA1014_2015_QUESTIONS,
  ma1014_2014: MA1014_2014_QUESTIONS,
  ma1014_model: MA1014_MODEL_QUESTIONS,
  ee1040_model: EE1040_MODEL_QUESTIONS,
  ee1040_2023_sample: EE1040_2023_SAMPLE_QUESTIONS,
  ee1040_2019: EE1040_2019_QUESTIONS,
  ee1040_2017: EE1040_2017_QUESTIONS,
  ee1040_2016: EE1040_2016_QUESTIONS,
  ee1040_2015: EE1040_2015_QUESTIONS,
  ee1040_2014: EE1040_2014_QUESTIONS
};

export function PaperDiagram({ id, size = 'question' }: DiagramComponentProps) {
  if (!id) return null;
  if (id.startsWith('cs25-')) return <Cs1033_2025Diagram id={id} size={size} />;
  if (id.startsWith('cs23-2023-')) return <Cs1033_2023Diagram id={id} size={size} />;
  if (id.startsWith('cs23-')) return <Cs1033Diagram id={id} size={size} />;
  if (id.startsWith('cs22b21-')) return <Cs1033_2022_b21Diagram id={id} size={size} />;
  if (id.startsWith('cs22-')) return <Cs1033_2022Diagram id={id} size={size} />;
  if (id.startsWith('cs20-')) return <Cs1033_2020Diagram id={id} size={size} />;
  if (id.startsWith('cs19-')) return <Cs1033_2019Diagram id={id} size={size} />;
  if (id.startsWith('cs18-')) return <Cs1033_2018Diagram id={id} size={size} />;
  if (id.startsWith('cs17-')) return <Cs1033_2017Diagram id={id} size={size} />;
  if (id.startsWith('cs16-')) return <Cs1033_2016Diagram id={id} size={size} />;
  if (id.startsWith('cs15-')) return <Cs1033_2015Diagram id={id} size={size} />;
  if (id.startsWith('mt24-')) return <Mt1023Diagram id={id} size={size} />;
  if (id.startsWith('mt23-')) return <Mt1023_2024Diagram id={id} size={size} />;
  if (id.startsWith('mt22-')) return <Mt1023_2023Diagram id={id} size={size} />;
  if (id.startsWith('mt21-')) return <Mt1023_2022_b21Diagram id={id} size={size} />;
  if (id.startsWith('mt20-')) return <Mt1023_2022Diagram id={id} size={size} />;
  if (id.startsWith('mt19-')) return <Mt1023_2020Diagram id={id} size={size} />;
  if (id.startsWith('mt18-')) return <Mt1023_2019Diagram id={id} size={size} />;
  if (id.startsWith('mt17-')) return <Mt1023_2018Diagram id={id} size={size} />;
  if (id.startsWith('mt16-')) return <Mt1023_2017Diagram id={id} size={size} />;
  if (id.startsWith('mt15-')) return <Mt1023_2016Diagram id={id} size={size} />;
  if (id.startsWith('mt14-')) return <Mt1023_2015Diagram id={id} size={size} />;
  if (id.startsWith('mt13-')) return <Mt1023_2014Diagram id={id} size={size} />;
  if (id.startsWith('me19-')) return <Me1032Diagram id={id} size={size} />;
  if (id.startsWith('me18-')) return <Me1032_2019Diagram id={id} size={size} />;
  if (id.startsWith('me17-')) return <Me1032_2018Diagram id={id} size={size} />;
  if (id.startsWith('me16-')) return <Me1032_2017Diagram id={id} size={size} />;
  if (id.startsWith('me15-')) return <Me1032_2016Diagram id={id} size={size} />;
  if (id.startsWith('me14-')) return <Me1032_2015Diagram id={id} size={size} />;
  if (id.startsWith('me13-')) return <Me1032_2014Diagram id={id} size={size} />;
  if (id.startsWith('ce24-')) return <Ce1023Diagram id={id} size={size} />;
  if (id.startsWith('ce21-')) return <Ce1023_2022Diagram id={id} size={size} />;
  if (id.startsWith('ce18-')) return <Ce1023_2019Diagram id={id} size={size} />;
  if (id.startsWith('ce16-')) return <Ce1023_2017Diagram id={id} size={size} />;
  if (id.startsWith('ce15-')) return <Ce1023_2016Diagram id={id} size={size} />;
  if (id.startsWith('ce14-')) return <Ce1023_2015Diagram id={id} size={size} />;
  if (id.startsWith('ce13-')) return <Ce1023_2014Diagram id={id} size={size} />;
  if (id.startsWith('ma24-')) return <Ma1014_2025Diagram id={id} size={size} />;
  if (id.startsWith('ma20-')) return <Ma1014_2022Diagram id={id} size={size} />;
  if (id.startsWith('eemod-')) return <Ee1040ModelDiagram id={id} size={size} />;
  if (id.startsWith('ee23s-')) return <Ee1040SampleDiagram id={id} size={size} />;
  if (id.startsWith('ee19-')) return <Ee1040_2019Diagram id={id} size={size} />;
  if (id.startsWith('ee17-')) return <Ee1040_2017Diagram id={id} size={size} />;
  if (id.startsWith('ee16-')) return <Ee1040_2016Diagram id={id} size={size} />;
  if (id.startsWith('ee15-')) return <Ee1040_2015Diagram id={id} size={size} />;
  if (id.startsWith('ee14-')) return <Ee1040_2014Diagram id={id} size={size} />;
  return null;
}
