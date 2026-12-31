"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { SiteIcon } from "@/components/site/SiteIcon";

type Notice = { text: string } | null;

function GoogleMark() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function NoticeSlot({ notice }: { notice: Notice }) {
  return (
    <div className="av-auth__notice-slot" role="status" aria-live="polite" aria-atomic="true">
      {notice ? (
        <div className="av-auth__notice">
          <span className="av-auth__notice-icon">
            <SiteIcon name="info" size={15} />
          </span>
          <p>{notice.text}</p>
        </div>
      ) : null}
    </div>
  );
}

interface PasswordFieldProps {
  id: string;
  name: string;
  label: string;
  autoComplete: string;
  placeholder: string;
  hint?: string;
}

function PasswordField({ id, name, label, autoComplete, placeholder, hint }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const lowerLabel = label.toLowerCase();

  return (
    <div className="av-field">
      <div className="av-field__label-row">
        <label htmlFor={id}>{label}</label>
        {hint ? <span>{hint}</span> : null}
      </div>
      <div className="av-field__control">
        <span className="av-field__icon">
          <SiteIcon name="lock" size={16} />
        </span>
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          minLength={8}
        />
        <button
          type="button"
          className="av-field__toggle"
          aria-label={visible ? `Hide ${lowerLabel}` : `Show ${lowerLabel}`}
          aria-pressed={visible}
          onClick={() => setVisible(value => !value)}
        >
          <SiteIcon name={visible ? "eyeOff" : "eye"} size={17} />
        </button>
      </div>
    </div>
  );
}

function SocialButtons({ onNotice }: { onNotice: (text: string) => void }) {
  return (
    <div className="av-social">
      <button
        type="button"
        className="av-social__btn"
        onClick={() => onNotice("Google sign-in isn’t connected yet. This is a design preview — nothing was shared.")}
      >
        <GoogleMark />
        <span>Continue with Google</span>
      </button>
      <button
        type="button"
        className="av-social__btn"
        onClick={() => onNotice("GitHub sign-in isn’t connected yet. This is a design preview — nothing was shared.")}
      >
        <GitHubMark />
        <span>Continue with GitHub</span>
      </button>
    </div>
  );
}

export function LoginForm() {
  const uid = useId();
  const [notice, setNotice] = useState<Notice>(null);
  const showNotice = (text: string) => setNotice({ text });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showNotice(
      "Authentication isn’t connected yet. This is a design preview — no credentials were sent or stored."
    );
  };

  return (
    <div className="av-authform">
      <div className="av-authform__head">
        <span className="av-eyebrow">Log in</span>
        <h1>Welcome back</h1>
        <p>Log in to continue to your AVERO workspace.</p>
      </div>

      <form className="av-form" onSubmit={handleSubmit} method="post">
        <div className="av-field">
          <div className="av-field__label-row">
            <label htmlFor={`${uid}-email`}>Email</label>
          </div>
          <div className="av-field__control">
            <span className="av-field__icon">
              <SiteIcon name="mail" size={16} />
            </span>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </div>
        </div>

        <PasswordField
          id={`${uid}-password`}
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
        />

        <div className="av-form__row">
          <label className="av-check">
            <input type="checkbox" name="remember" />
            <span className="av-check__box" aria-hidden="true">
              <SiteIcon name="check" size={11} />
            </span>
            <span>Remember me</span>
          </label>
          <button
            type="button"
            className="av-textbtn"
            onClick={() =>
              showNotice("Password recovery isn’t available yet. No reset email was sent.")
            }
          >
            Forgot password?
          </button>
        </div>

        <button type="submit" className="av-btn av-btn--lime av-btn--lg av-btn--full">
          Log in
          <SiteIcon name="arrow" size={16} />
        </button>
      </form>

      <NoticeSlot notice={notice} />

      <div className="av-divider">
        <span>or continue with</span>
      </div>

      <SocialButtons onNotice={showNotice} />

      <p className="av-authform__switch">
        New to AVERO? <Link href="/register">Create an account</Link>
      </p>
      <p className="av-authform__fine">
        <SiteIcon name="shield" size={13} />
        Design-only screen · no authentication, account or credential storage is connected.
      </p>
    </div>
  );
}

export function RegisterForm() {
  const uid = useId();
  const [notice, setNotice] = useState<Notice>(null);
  const showNotice = (text: string) => setNotice({ text });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showNotice(
      "Registration isn’t connected yet. This is a design preview — no account was created and no credentials were sent or stored."
    );
  };

  return (
    <div className="av-authform">
      <div className="av-authform__head">
        <span className="av-eyebrow">Get started</span>
        <h1>Create your account</h1>
        <p>Create an account to begin exploring AVERO.</p>
      </div>

      <form className="av-form" onSubmit={handleSubmit} method="post">
        <div className="av-field">
          <div className="av-field__label-row">
            <label htmlFor={`${uid}-name`}>Full name</label>
          </div>
          <div className="av-field__control">
            <span className="av-field__icon">
              <SiteIcon name="leads" size={16} />
            </span>
            <input
              id={`${uid}-name`}
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              required
            />
          </div>
        </div>

        <div className="av-field">
          <div className="av-field__label-row">
            <label htmlFor={`${uid}-email`}>Email</label>
          </div>
          <div className="av-field__control">
            <span className="av-field__icon">
              <SiteIcon name="mail" size={16} />
            </span>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </div>
        </div>

        <div className="av-form__pair">
          <PasswordField
            id={`${uid}-password`}
            name="password"
            label="Password"
            autoComplete="new-password"
            placeholder="Create a password"
            hint="8+ characters (proposed)"
          />
          <PasswordField
            id={`${uid}-confirm`}
            name="confirmPassword"
            label="Confirm password"
            autoComplete="new-password"
            placeholder="Repeat your password"
          />
        </div>

        <p className="av-form__terms">
          By continuing, you acknowledge AVERO’s proposed <Link href="/terms">Terms of Service</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link> — both are pending and not yet published.
        </p>

        <button type="submit" className="av-btn av-btn--lime av-btn--lg av-btn--full">
          Create account
          <SiteIcon name="arrow" size={16} />
        </button>
      </form>

      <NoticeSlot notice={notice} />

      <div className="av-divider">
        <span>or sign up with</span>
      </div>

      <SocialButtons onNotice={showNotice} />

      <p className="av-authform__switch">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
      <p className="av-authform__fine">
        <SiteIcon name="shield" size={13} />
        Design-only screen · no account is created and no credentials are sent or stored.
      </p>
    </div>
  );
}
