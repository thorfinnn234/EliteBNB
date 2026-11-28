import { Link } from "react-router-dom";
import authImage from "../../assets/images/auth-property-editorial.jpg";
import EliteLogo from "../public/EliteLogo";
import "./AuthLayout.css";

const defaultVisualDetails = ["Verified homes", "Private arrivals", "Thoughtful hosts"];

/**
 * Provides the shared editorial authentication shell used by auth pages.
 * Login and Register pass page-specific copy while existing recovery/verify
 * screens can continue rendering through the default visual treatment.
 */
export default function AuthLayout({
  children,
  eyebrow = "PRIVATE RESIDENCES",
  visualTitle = "Discover exceptional stays selected for design, place and experience.",
  visualCopy = "EliteBNB keeps authentication calm and focused while the visual side carries the same hospitality language as the public homepage.",
  visualDetails = defaultVisualDetails,
  visualImage = authImage,
  visualAlt = "EliteBNB architectural residence",
  visualPosition = "center",
  variant = "default",
  showBrand = false,
}) {
  return (
    <main className={`elite-auth elite-auth--${variant}`}>
      <div className="elite-auth__shell">
        <section className="elite-auth__form-panel" aria-label="Authentication form">
          <div className="elite-auth__form-shell">
            {showBrand ? (
              <Link to="/" className="elite-auth__brand-link">
                <EliteLogo variant="primary" />
                <span>Back to EliteBNB</span>
              </Link>
            ) : null}
            {children}
          </div>
        </section>

        <section className="elite-auth__visual-panel" aria-label="EliteBNB residence preview">

          <div className="elite-auth__visual-frame">
            <img
              src={visualImage}
              alt={visualAlt}
              style={{ objectPosition: visualPosition }}
              decoding="async"
              fetchPriority="high"
            />
            <span className="elite-auth__visual-shade" aria-hidden="true" />
            <div className="elite-auth__visual-copy">
              <p>{eyebrow}</p>
              <h2>{visualTitle}</h2>
              <span>{visualCopy}</span>
            </div>
            <div className="elite-auth__visual-details" aria-label="EliteBNB trust highlights">
              {visualDetails.map((detail) => (
                <span key={detail}>{detail}</span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
