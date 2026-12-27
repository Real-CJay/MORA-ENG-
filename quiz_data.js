// quiz_data.js - lightweight subject metadata registry and constants.
// Legacy bundled subject_data/*.js banks have been retired; all live modules load V2 content via content-delivery.

const SUBJECT_COUNTS = {
  "materials": {
    "pastUnit": {
      "count": 0,
      "placeholder": []
    },
    "pastPaper": {
      "count": 0,
      "placeholder": []
    },
    "targetHard": {
      "count": 0,
      "placeholder": []
    },
    "targetNormal": {
      "count": 0,
      "placeholder": []
    },
    "allTarget": {
      "count": 0,
      "placeholder": []
    }
  },
  "mechanics": {
    "pastUnit": {
      "count": 0,
      "placeholder": []
    },
    "pastPaper": {
      "count": 0,
      "placeholder": []
    },
    "targetHard": {
      "count": 0,
      "placeholder": []
    },
    "targetNormal": {
      "count": 0,
      "placeholder": []
    },
    "allTarget": {
      "count": 0,
      "placeholder": []
    }
  },
  "fluid": {
    "pastUnit": {
      "count": 0,
      "placeholder": []
    },
    "pastPaper": {
      "count": 0,
      "placeholder": []
    },
    "targetHard": {
      "count": 0,
      "placeholder": []
    },
    "targetNormal": {
      "count": 0,
      "placeholder": []
    },
    "allTarget": {
      "count": 0,
      "placeholder": []
    }
  },
  "math": {
    "pastUnit": {
      "count": 0,
      "placeholder": []
    },
    "pastPaper": {
      "count": 0,
      "placeholder": []
    },
    "targetHard": {
      "count": 0,
      "placeholder": []
    },
    "targetNormal": {
      "count": 0,
      "placeholder": []
    },
    "allTarget": {
      "count": 0,
      "placeholder": []
    }
  }
};

const SUBJECTS = {
  materials: {
    key: 'materials',
    label: 'Materials Science',
    semesterId: 'sem1',
    departmentIds: ['all'],
    icon: '⚗️',
    color: '#6c8bef',
    colorBg: '#1a2040',
    desc: 'Bonding, crystal structures & mechanical properties',
    pastUnit: SUBJECT_COUNTS.materials.pastUnit.placeholder,
    pastPaper: SUBJECT_COUNTS.materials.pastPaper.placeholder,
    targetHard: SUBJECT_COUNTS.materials.targetHard.placeholder,
    targetNormal: SUBJECT_COUNTS.materials.targetNormal.placeholder,
    allTarget: SUBJECT_COUNTS.materials.allTarget.placeholder,
    units: {1:'Atomic Structure & Bonding', 2:'Crystal Structure', 3:'Mechanical Properties', 4:'Degradation & Corrosion', 5:'Material Selection', 6:'Electrical Properties', 7:'Nanotechnology', 8:'Functional Properties'},
    unitColors: ['unit1','unit2','unit3','unit4','unit5','unit6','unit7','unit8'],
    hideEmptyPastUnits: true,
    historyKey: 'msq_history_materials',
    progressKeyPastUnit: 'msq_progress_unit_materials',
    progressKeyPastPaper: 'msq_progress_paper_materials',
    progressKeyTarget: 'msq_target_progress_materials',
  },
  mechanics: {
    key: 'mechanics',
    label: 'Mechanics',
    semesterId: 'sem1',
    departmentIds: ['all'],
    icon: '⚙️',
    color: '#4ade80',
    colorBg: '#0d2b1a',
    desc: 'Statics, dynamics, kinematics & structural mechanics',
    pastUnit: SUBJECT_COUNTS.mechanics.pastUnit.placeholder,
    pastPaper: SUBJECT_COUNTS.mechanics.pastPaper.placeholder,
    targetHard: SUBJECT_COUNTS.mechanics.targetHard.placeholder,
    targetNormal: SUBJECT_COUNTS.mechanics.targetNormal.placeholder,
    allTarget: SUBJECT_COUNTS.mechanics.allTarget.placeholder,
    units: {1:'Centroids & Plane Areas', 2:'Second Moments of Area', 3:'Trusses', 4:'Beams: Shear & Bending', 5:'Kinematics & Mechanisms', 6:'Kinetics & Vibrations'},
    unitColors: ['unit1','unit2','unit3','unit4','unit5','unit6'],
    historyKey: 'msq_history_mechanics',
    progressKeyPastUnit: 'msq_progress_unit_mechanics',
    progressKeyPastPaper: 'msq_progress_paper_mechanics',
    progressKeyTarget: 'msq_target_progress_mechanics',
  },
  fluid: {
    key: 'fluid',
    label: 'Fluid Mechanics',
    semesterId: 'sem1',
    departmentIds: ['all'],
    icon: '💧',
    color: '#38bdf8',
    colorBg: '#0c1f2e',
    desc: 'Fluid statics, dynamics, viscosity & pipe flow',
    pastUnit: SUBJECT_COUNTS.fluid.pastUnit.placeholder,
    pastPaper: SUBJECT_COUNTS.fluid.pastPaper.placeholder,
    targetHard: SUBJECT_COUNTS.fluid.targetHard.placeholder,
    targetNormal: SUBJECT_COUNTS.fluid.targetNormal.placeholder,
    allTarget: SUBJECT_COUNTS.fluid.allTarget.placeholder,
    units: {1:'Fluid Properties', 2:'Hydrostatics & Manometry', 3:'Hydrostatic Thrust', 4:'Buoyancy & Stability', 5:'Relative Equilibrium & Vortices', 6:'Fluid Flow & Continuity', 7:'Energy & Bernoulli', 8:'Pipe Flow & Siphons', 9:'Momentum & Moving Vanes', 10:'Fluid Machinery'},
    unitColors: ['unit1','unit2','unit3','unit4','unit5','unit6','unit7','unit8','unit9','unit10'],
    historyKey: 'msq_history_fluid',
    progressKeyPastUnit: 'msq_progress_unit_fluid',
    progressKeyPastPaper: 'msq_progress_paper_fluid',
    progressKeyTarget: 'msq_target_progress_fluid',
  },
  math: {
    key: 'math',
    label: 'Mathematics',
    semesterId: 'sem1',
    departmentIds: ['all'],
    icon: '📐',
    color: '#a78bfa',
    colorBg: '#1a1040',
    desc: 'MA1014 · Real Analysis, ODEs, Riemann Integration, Vectors, Matrices & Complex Numbers',
    pastUnit: SUBJECT_COUNTS.math.pastUnit.placeholder,
    pastPaper: SUBJECT_COUNTS.math.pastPaper.placeholder,
    targetHard: SUBJECT_COUNTS.math.targetHard.placeholder,
    targetNormal: SUBJECT_COUNTS.math.targetNormal.placeholder,
    allTarget: SUBJECT_COUNTS.math.allTarget.placeholder,
    units: {1:'Number System & Inequalities', 2:'Differential Equations', 3:'Riemann & Improper Integrals', 4:'Vectors & 3D Geometry', 5:'Matrices & Linear Algebra', 6:'Complex Numbers & Analysis', 7:'Functions, Limits & Continuity', 8:'Differentiability & Applications', 9:'Sequences & Series', 10:'Beta & Gamma Functions', 11:'Logic & Set Theory'},
    unitColors: ['unit1','unit2','unit3','unit4','unit5','unit6','unit7','unit8','unit9','unit10','unit11'],
    historyKey: 'msq_history_math',
    progressKeyPastUnit: 'msq_progress_unit_math',
    progressKeyPastPaper: 'msq_progress_paper_math',
    progressKeyTarget: 'msq_target_progress_math',
  },
};

const letters = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
