import { createRef, useEffect, useState } from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../../quiz_style.css';
import '../../../../desktop_shell.css';
import '../../../../desktop_ui.css';
import '../../../../home_carousel.css';
import { HomeView, type HomeModuleViewModel } from '../study-ui/HomeView';
import { StudyPathView } from '../study-ui/StudyPathView';
import { QuestionPlayerView, type QuestionPlayerHandle } from '../study-ui/QuestionPlayerView';
import { ResultsView } from '../study-ui/ResultsView';
import { MoraWelcomeGuide } from '../account-preview/WelcomeGuide';
import { PreviewDialog } from '../account-preview/PreviewDialog';

type SurfaceKey = 'home' | 'study-path' | 'player' | 'exam' | 'results' | 'welcome';

const SYNTHETIC_MODULES: HomeModuleViewModel[] = [
  {
    key: 'math',
    label: 'Mathematics',
    iconHtml: '<span class="modules-outline modules-outline--pink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19c3-8 4-14 8-14s4 6 6 14M6 12h11"/></svg></span>',
    palette: ['#db2777', '#9d174d', '#fdf2f8', '#fbcfe8', '#db2777', '#9d174d'],
    semesterLabels: ['Semester 1'],
    topicNumber: 1,
    mixed: false,
    chosenTopicKey: '1',
    previewTopics: [
      { key: '1', unitKey: 1, label: 'Vectors & Dot Products' },
      { key: '2', unitKey: 2, label: 'Eigenvalues & Matrices', completed: true },
      { key: 'mixed', label: 'Mixed practice' }
    ],
    hasTopics: true,
    loadState: 'ready',
    coverage: { attempted: 12, total: 24, percent: 50 }
  },
  {
    key: 'cs',
    label: 'Programming Fundamentals',
    iconHtml: '<span class="modules-outline modules-outline--emerald"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg></span>',
    palette: ['#059669', '#065f46', '#ecfdf5', '#a7f3d0', '#059669', '#065f46'],
    semesterLabels: ['Semester 1'],
    topicNumber: 1,
    mixed: false,
    chosenTopicKey: '1',
    previewTopics: [
      { key: '1', unitKey: 1, label: 'Bitwise Operations' },
      { key: '2', unitKey: 2, label: 'Recursion & Trees' },
      { key: 'mixed', label: 'Mixed practice' }
    ],
    hasTopics: true,
    loadState: 'ready',
    coverage: { attempted: 8, total: 20, percent: 40 }
  },
  {
    key: 'fluid',
    label: 'Fluid Mechanics',
    iconHtml: '<span class="modules-outline modules-outline--blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11Z"/></svg></span>',
    palette: ['#3b82f6', '#1d4ed8', '#eff6ff', '#bfdbfe', '#3b82f6', '#1d4ed8'],
    semesterLabels: ['Semester 1'],
    topicNumber: 1,
    mixed: false,
    chosenTopicKey: '1',
    previewTopics: [
      { key: '1', unitKey: 1, label: 'Hydrostatics & Manometry' },
      { key: 'mixed', label: 'Mixed practice' }
    ],
    hasTopics: true,
    loadState: 'ready',
    coverage: { attempted: 4, total: 16, percent: 25 }
  },
  {
    key: 'materials',
    label: 'Engineering Materials',
    iconHtml: '<span class="modules-outline modules-outline--orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/></svg></span>',
    palette: ['#f97316', '#c2410c', '#fff7ed', '#fed7aa', '#f97316', '#c2410c'],
    semesterLabels: ['Semester 1'],
    topicNumber: 1,
    mixed: false,
    chosenTopicKey: '1',
    previewTopics: [{ key: '1', unitKey: 1, label: 'Crystal Lattices' }],
    hasTopics: true,
    loadState: 'ready',
    coverage: { attempted: 2, total: 10, percent: 20 }
  }
];

function StudySurfacesPreviewApp() {
  const [surface, setSurface] = useState<SurfaceKey>('home');
  const [selectedModule, setSelectedModule] = useState('math');
  const [selectedTopicByMod, setSelectedTopicByMod] = useState<Record<string, string>>({});
  const [practiceAnswered, setPracticeAnswered] = useState(false);
  const [practiceSelected, setPracticeSelected] = useState(1);
  const [paused, setPaused] = useState(false);
  const [showReview, setShowReview] = useState(true);
  const [examSelected, setExamSelected] = useState<Record<string, number>>({});
  const playerRef = createRef<QuestionPlayerHandle | null>();

  useEffect(() => {
    const body = document.body;
    body.classList.toggle('mora-session', surface === 'player' || surface === 'exam');
    body.dataset.desktopScreen = surface === 'home' ? 'landing' : surface === 'study-path' ? 'subjectHome' : 'quiz';
    body.dataset.studyMenu = surface === 'study-path' ? 'topic' : '';
  }, [surface]);

  const modules = SYNTHETIC_MODULES.map(m => ({
    ...m,
    chosenTopicKey: selectedTopicByMod[m.key] || m.chosenTopicKey
  }));

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          padding: '12px 16px',
          borderBottom: '1px solid #e5e7eb',
          background: '#f8fafc'
        }}
      >
        {(
          [
            ['home', 'Home'],
            ['study-path', 'Study Path'],
            ['player', 'Practice Player'],
            ['exam', 'Exam Player'],
            ['results', 'Results'],
            ['welcome', 'Welcome Guide']
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSurface(key)}
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: surface === key ? '#3b5bff' : '#d1d5db',
              background: surface === key ? '#3b5bff' : '#fff',
              color: surface === key ? '#fff' : '#191919',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="app" style={{ padding: '24px 16px 48px', maxWidth: '1328px', margin: '0 auto' }}>
        {surface === 'home' && (
          <HomeView
            pending={false}
            signedIn
            name="C Jay"
            streakText="5"
            answeredText="42"
            accuracyText="84%"
            accuracyRatio={84}
            progressUnknown={false}
            offline={false}
            progressNoticeHtml=""
            manualTotal={0}
            manualCompleted={0}
            manualCompletedText="0"
            manualTotalText="0"
            weekDays={[
              { day: 'Monday', done: true },
              { day: 'Tuesday', done: true },
              { day: 'Wednesday', done: false },
              { day: 'Thursday', done: true },
              { day: 'Friday', done: true },
              { day: 'Saturday', done: true },
              { day: 'Sunday', done: false }
            ]}
            modules={modules}
            selectedKey={selectedModule}
            onSelectModule={setSelectedModule}
            onSelectTopic={(mod, top) => setSelectedTopicByMod(prev => ({ ...prev, [mod]: top }))}
            onPractice={() => setSurface('player')}
            onRoute={() => {}}
            onSignIn={() => {}}
            onRetryInventory={() => {}}
            onRetryModules={() => {}}
            onRetrySemesters={() => {}}
          />
        )}

        {surface === 'study-path' && (
          <StudyPathView
            moduleKey="math"
            placementKey="sem1_math"
            label="Mathematics"
            description="Synthetic study path preview with separated ground shadow and sticky dock."
            artworkHtml=""
            accent="#db2777"
            deep="#9d174d"
            topicsCount={2}
            papersCount={1}
            noticeHtml=""
            masteryItems={[
              {
                key: '1',
                label: 'Vectors & Dot Products',
                count: 12,
                detail: '12 questions',
                actionsHtml: '<button type="button" class="mora-path-action">Open unit practice</button>'
              },
              {
                key: '2',
                label: 'Eigenvalues & Matrices',
                count: 8,
                detail: '8 questions',
                completed: true,
                actionsHtml: '<button type="button" class="mora-path-action">Open unit practice</button>'
              }
            ]}
            archiveItems={[
              {
                key: '2025',
                label: '2025 Sample Paper',
                count: 20,
                detail: '20 questions',
                actionsHtml: '<button type="button" class="mora-path-action">Start paper</button>'
              }
            ]}
            archiveActionsHtml=""
          />
        )}

        {surface === 'player' && (
          <QuestionPlayerView
            handleRef={playerRef}
            props={{
              kind: 'legacy-practice',
              questionKey: 'syn-1',
              displayNum: 1,
              displayTotal: 5,
              resumeOffset: 0,
              pct: 20,
              score: practiceAnswered ? 1 : 0,
              answeredCount: practiceAnswered ? 1 : 0,
              timerText: '0:42',
              isLowCountdown: false,
              paused,
              flagsEnabled: true,
              flagged: false,
              questionId: 'syn-1',
              isTargetMode: false,
              modeLabel: 'Topic Practice',
              unitTag: 'Vectors & Dot Products',
              unitClass: 'u1',
              yearTag: 'Synthetic 2025',
              isHard: false,
              prevAnswer: null,
              hasFigure: false,
              hasBlockBody: false,
              bodyBlockKey: '',
              figureSrc: '',
              figureAlt: '',
              rawQuestionText: 'Compute the Euclidean norm of a = (3, 4).',
              questionBodyHtml: '<p>Compute the Euclidean norm of <strong>a = (3, 4)</strong>.</p>',
              options: [
                { letter: 'A', html: '3', isWide: false },
                { letter: 'B', html: '5', isWide: false },
                { letter: 'C', html: '7', isWide: false },
                { letter: 'D', html: '12', isWide: false }
              ],
              answered: practiceAnswered,
              selected: practiceSelected,
              correctIndex: 1,
              hasBlockExplanation: false,
              explanationBlockKey: '',
              explanationHtml: '<p>By Pythagoras: sqrt(3^2 + 4^2) = 5.</p>',
              nextLabel: 'Next question ->',
              onTogglePause: () => setPaused(v => !v),
              onToggleFlag: () => {},
              onEnlargeFigure: () => {},
              onCommitAnswer: idx => {
                setPracticeSelected(idx);
                setPracticeAnswered(true);
              },
              onNext: () => setPracticeAnswered(false)
            }}
          />
        )}

        {surface === 'exam' && (
          <QuestionPlayerView
            handleRef={playerRef}
            props={{
              kind: 'legacy-exam',
              pageKey: 'exam-p0',
              subjectLabel: 'Mathematics',
              totalAnswered: Object.keys(examSelected).length,
              totalQuestions: 2,
              timerText: '29:40',
              isLowCountdown: false,
              paused,
              pageIndex: 0,
              totalPages: 1,
              pageStart: 0,
              pageEnd: 2,
              flagsEnabled: true,
              questions: [
                {
                  id: 'ex-1',
                  globalNum: 1,
                  unitTag: 'Unit 1',
                  unitClass: 'u1',
                  year: 'Synthetic 2025',
                  isHard: false,
                  flagged: false,
                  selectedOpt: examSelected['ex-1'] ?? -1,
                  hasFigure: false,
                  hasBlockBody: false,
                  bodyBlockKey: '',
                  figureSrc: '',
                  figureAlt: '',
                  rawQuestionText: 'Sample exam question 1.',
                  bodyHtml: '<p>Sample exam question 1: What is 2 + 2?</p>',
                  options: [
                    { letter: 'A', html: '3' },
                    { letter: 'B', html: '4' }
                  ]
                }
              ],
              onTogglePause: () => setPaused(v => !v),
              onSubmitConfirm: () => setSurface('results'),
              onGoToPage: () => {},
              onSelectAnswer: (qId, optIdx) => setExamSelected(prev => ({ ...prev, [qId]: optIdx })),
              onToggleFlag: () => {},
              onEnlargeFigure: () => {}
            }}
          />
        )}

        {surface === 'results' && (
          <ResultsView
            props={{
              kind: 'legacy-results',
              pct: 100,
              score: 2,
              total: 2,
              wrong: 0,
              timeText: '0:42',
              isTimeUp: false,
              gradeLabel: 'Excellent',
              gradeMsg: 'Outstanding performance!',
              gradeColor: '#28cc75',
              isTargetMode: false,
              pathAttempt: true,
              showReview,
              unitBreakdown: [{ unit: 1, name: 'Vectors', correct: 2, total: 2, percent: 100, tone: 'good' }],
              postQuizInsightsHtml: '',
              reviewItems: [
                {
                  key: 'r1',
                  correct: true,
                  figureSrc: '',
                  figureAlt: '',
                  rawTextSingleLine: 'Compute |(3, 4)|.',
                  hasBlockBody: false,
                  blockKey: '',
                  bodyHtml: '<p>Compute |(3, 4)|.</p>',
                  chosenHtml: '5',
                  correctHtml: '5',
                  hasExplanation: true,
                  hasBlockExplanation: false,
                  explanationHtml: '<p>3^2 + 4^2 = 25, sqrt(25) = 5.</p>'
                }
              ],
              onPrimary: () => setSurface('study-path'),
              onRetryWrong: () => {},
              onToggleReview: () => setShowReview(v => !v),
              onSaveHtml: () => {},
              onShare: () => {},
              onHome: () => setSurface('home'),
              onEnlargeFigure: () => {}
            }}
          />
        )}

        {surface === 'welcome' && (
          <PreviewDialog label="Welcome to Mora Quiz" onClose={() => setSurface('home')} className="welcome-dialog">
            <MoraWelcomeGuide name="C Jay" onFinish={() => setSurface('home')} onSkip={() => setSurface('home')} />
          </PreviewDialog>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StudySurfacesPreviewApp />
  </StrictMode>
);
