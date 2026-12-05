import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MoraSignIn, type BatchOption } from './SignInPreview';
import { YouTab, type ActivityFixture } from './YouPreview';
import './preview.css';
import './preview-font.css';

type View = 'signin' | 'you';

const demoStudent = { name: 'Demo Student', batch: 'Batch 24' as BatchOption };
const params = new URLSearchParams(window.location.search);

function getActivityFixture(): ActivityFixture {
  const value = params.get('activity');
  return value === 'empty' || value === 'error' || value === 'manual' ? value : 'ready';
}

function checkDemoAddress(email: string) {
  if (!email.toLowerCase().endsWith('@example.test')) {
    throw new Error('Use an @example.test address in this local preview.');
  }
}

function AccountPreview() {
  const [view, setView] = useState<View>(() => params.get('view') === 'you' ? 'you' : 'signin');
  const [student, setStudent] = useState(demoStudent);

  function openYou(profile = demoStudent) {
    setStudent(profile);
    setView('you');
    window.scrollTo(0, 0);
  }

  return (
    <>
      <nav className="preview-nav" aria-label="Local preview navigation">
        <span>Local preview · synthetic data</span>
        <div>
          <button type="button" aria-pressed={view === 'signin'} onClick={() => setView('signin')}>Sign-in design</button>
          <button type="button" aria-pressed={view === 'you'} onClick={() => setView('you')}>You design</button>
        </div>
      </nav>
      {view === 'you' ? (
        <YouTab initialProfileName={student.name} batch={student.batch} initialActivity={getActivityFixture()} />
      ) : (
        <MoraSignIn
          onSignIn={({ email, password }) => {
            checkDemoAddress(email);
            if (password !== 'mora-demo') throw new Error('Use mora-demo as the preview password.');
            openYou();
          }}
          onSignUp={({ name, email, batch }) => {
            checkDemoAddress(email);
            openYou({ name, batch });
          }}
          onResetPassword={async (email) => {
            checkDemoAddress(email);
            await new Promise(resolve => window.setTimeout(resolve, 800));
          }}
          onGoogleAuth={() => openYou()}
        />
      )}
    </>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Account preview root is missing.');
createRoot(root).render(<AccountPreview />);
