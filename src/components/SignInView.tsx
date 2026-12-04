import { useAuth } from "../auth/useAuth";
import BrandMark from "./BrandMark";
import styles from "./SignInView.module.css";

export default function SignInView() {
  const { signIn, errorMessage } = useAuth();

  return (
    <main id="app-shell" className="page-shell">
      <section className="panel hero-panel">
        <div className={styles.brandHeader}>
          <BrandMark size={48} />
          <div className={styles.brandText}>
            <p className={styles.brandName}>HelloFirebase</p>
            <p className={styles.brandTagline}>Operations &amp; Notes Workspace</p>
          </div>
        </div>

        <h1 id="app-title">Welcome to HelloFirebase</h1>
        <p className={styles.lead}>
          A private operations dashboard and collaborative notes workspace for approved team
          members. Sign in with your Google account to access your workspace or request membership.
        </p>

        <div className={styles.featureGrid} aria-label="Workspace overview">
          <article className={styles.featureCard}>
            <h2 className={styles.featureTitle}>Private &amp; Shared Notes</h2>
            <p className={styles.featureBody}>
              Draft personal notes or read team-published operational updates in one place.
            </p>
          </article>
          <article className={styles.featureCard}>
            <h2 className={styles.featureTitle}>Allow-List Access</h2>
            <p className={styles.featureBody}>
              New members can submit an access request for administrator review and approval.
            </p>
          </article>
          <article className={styles.featureCard}>
            <h2 className={styles.featureTitle}>Firebase Security</h2>
            <p className={styles.featureBody}>
              Protected by Google Authentication and Cloud Firestore role-based security rules.
            </p>
          </article>
        </div>

        <div className="button-row">
          <button
            id="google-sign-in"
            type="button"
            className="primary-button"
            onClick={() => void signIn()}
          >
            Sign in with Google
          </button>
        </div>

        <p className={styles.authNote}>
          Authentication is handled directly by Google through Firebase Auth — no password is
          entered on this page.
        </p>

        {errorMessage ? (
          <p className="auth-error" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </section>
    </main>
  );
}
