import './Brand.css';

export default function Brand({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="auth-brand">
        <span className="auth-mark-crop">
          <img src="/vrize-logo.png" alt="VRIZE" />
        </span>
      </div>
    );
  }

  return (
    <div className="auth-brand">
      <img src="/vrize-logo.png" alt="VRIZE" className="auth-logo" />
    </div>
  );
}
