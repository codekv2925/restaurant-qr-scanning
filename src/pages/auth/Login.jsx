
import { useState } from "react";
import {
  UtensilsCrossed,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  ChefHat,
} from "lucide-react";
import Input from "../../components/ui/input/Input";
import Button from "../../components/ui/button/Button";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
        setError("Please enter your email and password.");
        return;
    }

    if (onLogin) {
      try {
        await onLogin({ email, password, remember });
      } catch (err) {
        setError(err.message || "Unable to login. Please try again.");
      }
    } else {
      setError("Login API is not connected yet.");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-body)] flex items-center justify-center p-3 sm:p-6 lg:p-10">

      <div className="w-full max-w-6xl min-h-[600px] lg:min-h-[650px] bg-[var(--bg-surface)] rounded-2xl sm:rounded-3xl shadow-[var(--shadow-login)] overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT BRANDING SECTION */}

        <div className="relative hidden lg:flex flex-col justify-between bg-[var(--color-primary)] p-10 xl:p-14 text-[var(--text-white)] overflow-hidden">

          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-12 h-12 bg-[var(--bg-surface)] rounded-xl flex items-center justify-center">
              <UtensilsCrossed className="text-[var(--color-primary)]" size={26} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                Restaurant POS
              </h1>
              <p className="text-xs text-[var(--text-brand-light)]">
                Smart Restaurant Management
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-7">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full">
              <ChefHat size={17} />
              <span className="text-sm">Restaurant PDA System</span>
            </div>

            <div>
              <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                Manage your
                <br />
                restaurant orders
                <br />
                <span className="text-[var(--color-secondary)]">
                  smarter & faster.
                </span>
              </h2>

              <p className="mt-5 text-[var(--text-brand-light)] text-base leading-7 max-w-md">
                Take orders, manage tables and connect with your kitchen
                through one simple digital platform.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3">

              <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                <UtensilsCrossed className="text-[var(--color-secondary)] mb-3" size={23} />
                <h3 className="font-semibold">Quick Ordering</h3>
                <p className="text-xs text-[var(--text-brand-light)] mt-1">
                  Faster order management
                </p>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                <ShieldCheck className="text-[var(--color-secondary)] mb-3" size={23} />
                <h3 className="font-semibold">Secure Access</h3>
                <p className="text-xs text-[var(--text-brand-light)] mt-1">
                  Role-based login
                </p>
              </div>

            </div>
          </div>

          <div className="relative z-10 text-xs text-[var(--text-brand-light)]">
            © {new Date().getFullYear()} Restaurant Management System.
            All rights reserved.
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}

        <div className="flex flex-col justify-center px-5 py-10 sm:px-12 lg:px-14 xl:px-20">

          {/* MOBILE BRANDING */}

          <div className="flex lg:hidden items-center justify-center gap-3 mb-10">
            <div className="w-12 h-12 bg-[var(--color-primary)] rounded-xl flex items-center justify-center">
              <UtensilsCrossed className="text-[var(--text-white)]" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[var(--text-primary)]">
                Restaurant POS
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Smart Restaurant Management
              </p>
            </div>
          </div>

          <div className="w-full max-w-md mx-auto">

            <div className="mb-8">
              <span className="text-sm font-semibold text-[var(--text-success)]">
                WELCOME BACK
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mt-3">
                Sign in to PDA
              </h2>

              <p className="text-[var(--text-secondary)] text-sm mt-3 leading-6">
                Enter your credentials to access your restaurant workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}

                <div>
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      leftIcon={UserRound}
                      required
                    />
                </div>

              {/* PASSWORD */}

              <div>
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leftIcon={LockKeyhole}
                  rightIcon={showPassword ? EyeOff : Eye}
                  onRightIconClick={() => setShowPassword(!showPassword)}
                  required
                />
              </div>

              {/* REMEMBER ME */}

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 accent-[var(--color-primary)] rounded"
                  />

                  <span className="text-sm text-[var(--text-secondary)]">
                    Remember me
                  </span>
                </label>
              </div>

              {/* ERROR */}

              {error && (
                <div className="bg-[var(--bg-danger)] border border-[var(--border-danger)] text-[var(--text-danger)] text-sm rounded-lg p-3">
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}

              {/* <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={ArrowRight}
              >
                Sign In
              </Button> */}

              <Link
                to="/owner/dashboard"
                className="
                  inline-flex w-full items-center justify-center gap-2
                  rounded-xl border border-[var(--primary-color)]
                  bg-[var(--primary-color)]
                  px-6 py-3
                  text-sm font-semibold text-success
                  shadow-sm
                  transition-all duration-200
                  hover:bg-[var(--primary-hover)]
                  hover:shadow-md
                  active:scale-[0.98]
                "
              >
                Sign In
                <ArrowRight size={18} />
              </Link>

            </form>

            <div className="mt-8 pt-6 border-t border-[var(--border-light)] text-center">
              <div className="flex items-center justify-center gap-2 text-[var(--text-muted)]">
                <ShieldCheck size={16} />
                <span className="text-xs">
                  Secure Restaurant Staff Access
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
