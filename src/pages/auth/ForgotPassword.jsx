import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import { authService } from "../../services/authService";
import { getApiErrorMessage } from "../../services/getApiErrorMessage";

const REDIRECT_DELAY_MS = 1600;

/**
 * First step of password recovery: requests a reset code for an email.
 * The backend answers the same way whether or not the account exists, so the
 * copy here never confirms that an email is registered.
 */
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const redirectTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(redirectTimer.current), []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Email is required");
      return;
    }

    setLoading(true);

    try {
      await authService.forgotPassword({ email: trimmedEmail });
      setSent(true);

      redirectTimer.current = window.setTimeout(() => {
        navigate(
          `/verify-reset-code?email=${encodeURIComponent(trimmedEmail)}`,
        );
      }, REDIRECT_DELAY_MS);
    } catch (err) {
      setError(getApiErrorMessage(err, "We couldn't send a reset code. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      showBrand
      eyebrow="ACCOUNT RECOVERY"
      visualTitle="A quiet way back in."
      visualCopy="Reset your password in a couple of minutes and pick up right where your next stay left off."
      visualDetails={["Secure reset", "6-digit code", "15 minute window"]}
    >
      <div className="elite-auth-form">
        <div className="elite-auth-form__intro">
          <p className="elite-auth-form__eyebrow">FORGOT PASSWORD</p>
          <h1>Reset your password.</h1>
          <p>
            Enter the email on your account and we'll send you a 6-digit reset
            code.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="elite-auth-form__fields" noValidate>
          <div className="elite-auth-form__field">
            <label htmlFor="forgot-email">Email</label>
            <input
              id="forgot-email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="elite-field elite-auth-form__input"
              disabled={sent}
              required
            />
          </div>

          {error ? (
            <p className="elite-auth-form__error" role="alert">
              {error}
            </p>
          ) : null}

          {sent ? (
            <p className="elite-auth-form__notice" role="status">
              If an account exists for that email, a reset code is on its way.
              Taking you to the next step…
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading || sent}
            className="elite-btn elite-btn--primary elite-btn--block elite-auth-form__submit"
          >
            {loading ? "Sending…" : sent ? "Code sent" : "Send reset code"}
          </button>
        </form>

        <p className="elite-auth-form__switch">
          Remember your password? <Link to="/login">Back to login</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
