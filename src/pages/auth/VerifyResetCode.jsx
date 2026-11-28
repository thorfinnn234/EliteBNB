import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRecoveryRestart from "../../components/auth/AuthRecoveryRestart";
import { authService } from "../../services/authService";
import { getApiErrorMessage } from "../../services/getApiErrorMessage";

const CODE_LENGTH = 6;

/**
 * Second step of password recovery: checks the emailed code, then hands it to
 * the reset step through router state so it never lands in the URL/history.
 */
export default function VerifyResetCode() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get("email")?.trim() ?? "";

  if (!email) {
    return <AuthRecoveryRestart />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (code.length !== CODE_LENGTH) {
      setError(`Enter the ${CODE_LENGTH}-digit code from your email.`);
      return;
    }

    setLoading(true);

    try {
      await authService.verifyResetCode({ email, code });
      navigate(`/reset-password?email=${encodeURIComponent(email)}`, {
        state: { code },
      });
    } catch (err) {
      setError(getApiErrorMessage(err, "Invalid or expired reset code"));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setNotice("");
    setResending(true);

    try {
      await authService.forgotPassword({ email });
      setCode("");
      setNotice("A new code is on its way. Earlier codes no longer work.");
    } catch (err) {
      setError(getApiErrorMessage(err, "We couldn't resend the code. Please try again."));
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      showBrand
      eyebrow="ACCOUNT RECOVERY"
      visualTitle="Almost there."
      visualCopy="Check your inbox for the 6-digit code. It expires 15 minutes after it was sent."
      visualDetails={["Secure reset", "6-digit code", "15 minute window"]}
    >
      <div className="elite-auth-form">
        <div className="elite-auth-form__intro">
          <p className="elite-auth-form__eyebrow">CHECK YOUR EMAIL</p>
          <h1>Enter your code.</h1>
          <p>
            We sent a 6-digit code to <strong>{email}</strong>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="elite-auth-form__fields" noValidate>
          <div className="elite-auth-form__field">
            <label htmlFor="reset-code">Reset code</label>
            <input
              id="reset-code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              maxLength={CODE_LENGTH}
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
              }
              placeholder="000000"
              className="elite-field elite-auth-form__input elite-auth-form__input--code"
              autoFocus
              required
            />
          </div>

          {error ? (
            <p className="elite-auth-form__error" role="alert">
              {error}
            </p>
          ) : null}

          {notice ? (
            <p className="elite-auth-form__notice" role="status">
              {notice}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="elite-btn elite-btn--primary elite-btn--block elite-auth-form__submit"
          >
            {loading ? "Verifying…" : "Continue"}
          </button>
        </form>

        <p className="elite-auth-form__switch">
          Didn't get it?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="elite-auth-form__text-button"
          >
            {resending ? "Sending…" : "Resend code"}
          </button>
          {" · "}
          <Link to="/forgot-password">Use another email</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
