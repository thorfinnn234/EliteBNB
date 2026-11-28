import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import { authService } from "../../services/authService";

/**
 * Extracts a readable backend error message while guarding against object
 * responses that React cannot render directly.
 */
function getAuthErrorMessage(error, fallback) {
  const responseData = error.response?.data;

  return (
    responseData?.message ||
    responseData?.error ||
    (typeof responseData === "string" ? responseData : fallback)
  );
}

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email");

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendError, setResendError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await authService.verifyEmail({
        email,
        code,
      });

      navigate("/login");
    } catch (err) {
      setError(getAuthErrorMessage(err, "Verification failed"));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calls the backend resend-verification endpoint for the email in the route.
   * It disables repeated clicks during the request and leaves the existing
   * verification form untouched.
   */
  const handleResendVerification = async () => {
    setResendError("");
    setResendSuccess("");

    if (!email) {
      setResendError("Email address is missing. Please return to registration.");
      return;
    }

    setResendLoading(true);

    try {
      await authService.resendVerification({ email });
      setResendSuccess("A new verification code has been sent.");
    } catch (err) {
      setResendError(
        getAuthErrorMessage(err, "Could not resend verification code.")
      );
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthLayout
      showBrand
      eyebrow="ALMOST IN"
      visualTitle="One code from your first stay."
      visualCopy="Confirming your email keeps bookings, messages and receipts going to the right place."
      visualDetails={["Verified guests", "6-digit code", "10 minute window"]}
    >
      <div className="elite-auth-form">
        <div className="elite-auth-form__intro">
          <p className="elite-auth-form__eyebrow">VERIFY YOUR EMAIL</p>
          <h1>Check your inbox.</h1>
          <p>
            We sent a 6-digit verification code
            {email ? (
              <>
                {" "}to <strong>{email}</strong>
              </>
            ) : null}
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="elite-auth-form__fields" noValidate>
          <div className="elite-auth-form__field">
            <label htmlFor="verification-code">Verification code</label>
            <input
              id="verification-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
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

          {resendSuccess ? (
            <p className="elite-auth-form__notice" role="status">
              {resendSuccess}
            </p>
          ) : null}

          {resendError ? (
            <p className="elite-auth-form__error" role="alert">
              {resendError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading || code.length !== 6}
            className="elite-btn elite-btn--primary elite-btn--block elite-auth-form__submit"
          >
            {loading ? "Verifying…" : "Verify email"}
          </button>
        </form>

        <p className="elite-auth-form__switch">
          Didn't receive the code?{" "}
          <button
            type="button"
            disabled={resendLoading || !email}
            className="elite-auth-form__text-button"
            onClick={handleResendVerification}
          >
            {resendLoading ? "Sending…" : "Resend code"}
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
