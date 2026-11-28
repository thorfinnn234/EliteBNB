import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";

/**
 * Shown when a password-recovery step is opened without the details from the
 * previous step (e.g. a bookmarked or refreshed link).
 */
export default function AuthRecoveryRestart() {
  return (
    <AuthLayout
      showBrand
      eyebrow="ACCOUNT RECOVERY"
      visualTitle="Let's start again."
      visualCopy="Reset links only work in the browser where they were requested. A fresh code takes a moment."
      visualDetails={["Secure reset", "6-digit code", "15 minute window"]}
    >
      <div className="elite-auth-form">
        <div className="elite-auth-form__intro">
          <p className="elite-auth-form__eyebrow">LINK EXPIRED</p>
          <h1>Start the reset again.</h1>
          <p>
            This step needs details from the previous one. Request a fresh code
            to continue.
          </p>
        </div>

        <Link to="/forgot-password" className="elite-btn elite-btn--primary elite-btn--block elite-auth-form__submit elite-auth-form__submit--link">
          Request a new code
        </Link>

        <p className="elite-auth-form__switch">
          Remember your password? <Link to="/login">Back to login</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
