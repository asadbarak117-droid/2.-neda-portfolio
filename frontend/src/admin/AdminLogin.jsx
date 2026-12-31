import { useState } from "react";
import {
  LockKeyhole,
  Mail,
  LoaderCircle,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { apiRequest } from "../lib/api";

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      if (!result?.success || !result?.data?.admin) {
        throw new Error(result?.message || "Login failed.");
      }

      onLogin(result.data.admin);
    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          "Cannot connect to the server. Please check that Backend is running and restart Frontend.",
        );
      } else {
        setError(err.message || "Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login">
      <style>{`
        .admin-login {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 20px;
          background: #F4F0E2;
          color: #263746;
          font-family: inherit;
        }

        .admin-login-card {
          width: 100%;
          max-width: 420px;
          background: white;
          padding: 38px;
          border-radius: 20px;
          box-shadow: 0 15px 50px #26374612;
        }

        .admin-login-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          background: #F4BAA3;
          border-radius: 15px;
          margin-bottom: 22px;
        }

        .admin-login h1 {
          font-size: 27px;
          font-weight: 900;
          margin: 0 0 8px;
        }

        .admin-login p {
          color: #718096;
          font-size: 14px;
          margin-bottom: 28px;
        }

        .admin-login label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .admin-login-field {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 0 13px;
          margin-bottom: 20px;
        }

        .admin-login-field input {
          width: 100%;
          min-width: 0;
          padding: 14px 0;
          border: 0;
          outline: none;
          font-size: 14px;
          background: transparent;
          color: #263746;
        }

        .admin-login-field:focus-within {
          border-color: #619DC6;
        }

        .admin-login-eye {
          width: auto !important;
          padding: 6px !important;
          background: transparent !important;
          color: #718096 !important;
          border: 0;
          cursor: pointer;
          display: grid !important;
          place-items: center;
        }

        .admin-login-eye:hover {
          color: #263746 !important;
        }

        .admin-login button.admin-submit {
          width: 100%;
          border: 0;
          border-radius: 10px;
          padding: 15px;
          background: #263746;
          color: white;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
        }

        .admin-login button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .admin-login-error {
          color: #dc2626;
          background: #fef2f2;
          border-radius: 9px;
          padding: 12px;
          font-size: 13px;
          margin-bottom: 18px;
        }
      `}</style>

      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="admin-login-icon">
          <ShieldCheck size={27} />
        </div>

        <h1>Admin Login</h1>
        <p>Sign in to manage your NEDA.DEV portfolio.</p>

        <label htmlFor="admin-email">Email Address</label>

        <div className="admin-login-field">
          <Mail size={18} />

          <input
            id="admin-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <label htmlFor="admin-password">Password</label>

        <div className="admin-login-field">
          <LockKeyhole size={18} />

          <input
            id="admin-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="admin-login-eye"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        {error && <div className="admin-login-error">{error}</div>}

        <button type="submit" className="admin-submit" disabled={loading}>
          {loading ? (
            <>
              <LoaderCircle size={18} />
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
