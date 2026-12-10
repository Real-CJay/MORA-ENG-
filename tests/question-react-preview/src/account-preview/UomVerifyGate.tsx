import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Check, KeyRound, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { MoraSelect } from './MoraSelect';
import { previewBatches, type BatchOption } from './SignInPreview';

const UOM_EMAIL_RE = /^[a-z0-9._%+-]+@uom\.lk$/i;

function inferBatch(value: string): BatchOption | '' {
  const match = /\.([0-9]{2})@uom\.lk$/i.exec(value.trim());
  if (!match) return '';
  const candidate = `Batch ${match[1]}` as BatchOption;
  return (previewBatches as readonly string[]).includes(candidate) ? candidate : '';
}

export interface UomVerifyGateProps {
  accountEmail: string;
  displayName?: string;
  onSendCode: (uomEmail: string) => Promise<{ cooldown?: number } | void>;
  onVerifyCode: (payload: { uomEmail: string; code: string; batch: number | null }) => Promise<void>;
  onContinueGuest: () => Promise<void> | void;
  onSignOut: () => Promise<void> | void;
}

export const UomVerifyGate: React.FC<UomVerifyGateProps> = ({
  accountEmail,
  displayName,
  onSendCode,
  onVerifyCode,
  onContinueGuest,
  onSignOut
}) => {
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [uomEmail, setUomEmail] = useState('');
  const [batch, setBatch] = useState<BatchOption | ''>('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = window.setTimeout(() => setCooldown(c => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [cooldown]);

  const sendCode = async (targetEmail: string) => {
    const clean = targetEmail.trim().toLowerCase();
    if (!UOM_EMAIL_RE.test(clean)) {
      setErrorMsg('Enter your University of Moratuwa email ending in @uom.lk (e.g. name.25@uom.lk).');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await onSendCode(clean);
      setUomEmail(clean);
      setStep('code');
      setCooldown(res?.cooldown || 45);
      setStatusMsg(`We sent a 6-digit verification code to ${clean}.`);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Could not send verification code. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    if (!batch) {
      const inferred = inferBatch(uomEmail);
      if (inferred) setBatch(inferred);
      else {
        setErrorMsg('Choose your intake batch.');
        return;
      }
    }
    void sendCode(uomEmail);
  };

  const handleCodeSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const digits = code.replace(/\s+/g, '');
    if (!/^\d{6}$/.test(digits)) {
      setErrorMsg('Enter the 6-digit code from your @uom.lk inbox.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const batchNum = batch ? Number(batch.replace('Batch ', '')) : null;
      await onVerifyCode({ uomEmail: uomEmail.trim().toLowerCase(), code: digits, batch: batchNum });
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Incorrect or expired code. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[520px] bg-white text-[#140404] px-6 py-8 sm:px-10 sm:py-10 flex items-center justify-center">
      <div className="w-full max-w-[430px] mx-auto">
        <div className="flex items-center justify-between gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFAEE] border border-[#D4F5DD] text-[11px] font-semibold text-[#009B2B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>UoM Student Verification</span>
          </span>
          {accountEmail ? (
            <span className="text-[11px] text-[rgba(0,0,0,0.5)] truncate max-w-[200px]" title={accountEmail}>
              {accountEmail}
            </span>
          ) : null}
        </div>

        <h1 className="text-[26px] sm:text-[28px] font-medium tracking-[-0.6px] leading-[1.18] text-[#140404]">
          {step === 'email' ? 'Verify your @uom.lk email' : 'Enter your 6-digit code'}
        </h1>
        <p className="text-sm text-[rgba(0,0,0,0.56)] mt-2 leading-relaxed">
          {step === 'email'
            ? `${displayName ? `Hi ${displayName}! ` : ''}Mora Quiz is free for University of Moratuwa undergraduates. Verify your @uom.lk email once to unlock your account.`
            : `Check your University of Moratuwa inbox (${uomEmail}) and enter the 6-digit code below.`}
        </p>

        {errorMsg ? (
          <div role="alert" className="mt-5 rounded-2xl bg-[#FFF1EE] border border-[#E55F45]/30 px-4 py-3 flex items-start gap-2.5 text-xs text-[#C43939]">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{errorMsg}</span>
          </div>
        ) : null}

        {statusMsg ? (
          <div role="status" className="mt-5 rounded-2xl bg-[#EAFAEE] border border-[#D4F5DD] px-4 py-3 flex items-start gap-2.5 text-xs text-[#009B2B]">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{statusMsg}</span>
          </div>
        ) : null}

        {step === 'email' ? (
          <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="uom-verify-email" className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                  UoM email
                </label>
                <span className="text-[11px] text-[rgba(0,0,0,0.45)]">@uom.lk required</span>
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-[rgba(0,0,0,0.38)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="uom-verify-email"
                  type="email"
                  required
                  value={uomEmail}
                  onChange={(e) => {
                    const next = e.target.value;
                    setUomEmail(next);
                    if (!batch) {
                      const inferred = inferBatch(next);
                      if (inferred) setBatch(inferred);
                    }
                  }}
                  placeholder="name.25@uom.lk"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm text-[#140404] placeholder:text-[rgba(0,0,0,0.35)] transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span id="uom-verify-batch-label" className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                  Your intake batch
                </span>
                <span className="text-[11px] text-[rgba(0,0,0,0.42)]">Used for Batch League</span>
              </div>
              <MoraSelect
                id="uom-verify-batch"
                ariaLabelledBy="uom-verify-batch-label"
                value={batch}
                placeholder="Choose your batch"
                options={previewBatches.map((option) => ({ value: option, label: option }))}
                onChange={(value) => setBatch(value as BatchOption | '')}
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="group w-full py-3.5 px-6 rounded-[54px] bg-[#140404] hover:bg-[#1f1212] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_6px_18px_rgba(20,4,4,0.12)]"
            >
              <span>{busy ? 'Sending code…' : 'Send verification code'}</span>
              {!busy ? <ArrowRight className="w-4 h-4 text-[#2ac852] group-hover:translate-x-0.5 transition-transform" /> : null}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCodeSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="uom-verify-code" className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                6-digit verification code
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[rgba(0,0,0,0.38)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="uom-verify-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                  placeholder="123456"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-lg font-mono tracking-[0.35em] text-[#140404] placeholder:text-[rgba(0,0,0,0.28)] transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="group w-full py-3.5 px-6 rounded-[54px] bg-[#140404] hover:bg-[#1f1212] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_6px_18px_rgba(20,4,4,0.12)]"
            >
              <span>{busy ? 'Verifying…' : 'Verify & unlock account'}</span>
              {!busy ? <ArrowRight className="w-4 h-4 text-[#2ac852] group-hover:translate-x-0.5 transition-transform" /> : null}
            </button>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                disabled={busy || cooldown > 0}
                onClick={() => void sendCode(uomEmail)}
                className="inline-flex items-center gap-1.5 font-medium text-[#009B2B] hover:underline disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => { setStep('email'); setCode(''); setErrorMsg(null); setStatusMsg(null); }}
                className="text-[rgba(0,0,0,0.55)] hover:text-[#140404] underline cursor-pointer"
              >
                Change email
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 pt-5 border-t border-[rgba(0,0,0,0.08)] flex flex-col gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => void onContinueGuest()}
            className="w-full py-2.5 px-5 rounded-[54px] bg-[#F7F7F8] hover:bg-[#EFEFEF] border border-[rgba(0,0,0,0.08)] text-xs font-medium text-[rgba(0,0,0,0.72)] hover:text-[#140404] transition-colors cursor-pointer"
          >
            Continue as guest
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void onSignOut()}
            className="text-center text-xs text-[rgba(0,0,0,0.5)] hover:text-[#140404] underline py-1 cursor-pointer"
          >
            Sign out and use another account
          </button>
        </div>
      </div>
    </div>
  );
};
