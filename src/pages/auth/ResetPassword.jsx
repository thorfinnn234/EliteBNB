import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRecoveryRestart from "../../components/auth/AuthRecoveryRestart";
import { authService } from "../../services/authService";
import { getApiErrorMessage } from "../../services/getApiErrorMessage";

const MIN_PASSWORD_LENGTH = 8;

/**
 * Final step of password recovery. The verified code arrives through router
 * state (older links may still carry it as a query param).
 */
export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const email = searchParams.get("email")?.trim() ?? "";
  const code = location.state?.code ?? searchParams.get("code") ?? "";

  if (!email || !code) {
    return <AuthRecoveryRestart />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await authService.resetPassword({
        email,
        code,
        newPassword: password,
      });
      navigate("/login?reset=success", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, "We couldn't reset your password. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const inputType = showPassword ? "text" : "password";

  return (
    <AuthLayout
      showBrand
      eyebrow="ACCOUNT RECOVERY"
      visualTitle="A fresh key for your stays."
      visualCopy="Choose a password you haven't used here before. You'll sign in with it right after."
      visualDetails={["Secure reset", "Min. 8 characters", "Encrypted"]}
    >
      <div className="elite-auth-form">
        <div className="elite-auth-form__intro">
          <p className="elite-auth-form__eyebrow">NEW PASSWORD</p>
          <h1>Choose a new password.</h1>
          <p>Use at least {MIN_PASSWORD_LENGTH} characters.</p>
        </div>

        <form onSubmit={handleSubmit} className="elite-auth-form__fields" noValidate>
          <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />

          <div className="elite-auth-form__field">
            <label htmlFor="new-password">New password</label>
            <div className="elite-auth-form__password">
              <input
                id="new-password"
                type={inputType}
                name="newPassword"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className="elite-field elite-auth-form__input"
                minLength={MIN_PASSWORD_LENGTH}
                autoFocus
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="elite-auth-form__reveal"
                aria-label={showPassword ? "Hide passwords" : "Show passwords"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="elite-auth-form__field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              id="confirm-password"
              type={inputType}
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat your new password"
              className="elite-field elite-auth-form__input"
              required
            />
          </div>

          {error ? (
            <p className="elite-auth-form__error" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="elite-btn elite-btn--primary elite-btn--block elite-auth-form__submit"
          >
            {loading ? "Saving…" : "Reset password"}
          </button>
        </form>

        <p className="elite-auth-form__switch">
          Remember your password? <Link to="/login">Back to login</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
