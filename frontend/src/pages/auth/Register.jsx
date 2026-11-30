import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      return;
    }

    if (name.length < 2) {
      setStatus({
        type: "error",
        message: "Name must be at least 2 characters.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (password.length < 6) {
      setStatus({
        type: "error",
        message: "Password must be at least 6 characters.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setStatus({
        type: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    if (!formData.agreeTerms) {
      setStatus({
        type: "error",
        message: "Please agree to the Terms of Service & Privacy Policy.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Fetch existing users from localStorage
      const existingUsersRaw = localStorage.getItem("velora_users");
      const users = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

      // Check if user already exists
      const userExists = users.some((u) => u.email === email);
      if (userExists) {
        setStatus({
          type: "error",
          message: "An account with this email already exists. Please log in.",
        });
        setIsSubmitting(false);
        return;
      }

      // Add new user
      const newUser = {
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("velora_users", JSON.stringify(users));

      // Automatically sign in the user
      const sessionUser = { name: newUser.name, email: newUser.email };
      localStorage.setItem("velora_currentUser", JSON.stringify(sessionUser));
      window.dispatchEvent(new Event("authChange"));

      setStatus({
        type: "success",
        message: `Welcome to VELORA, ${name}! Your account has been created. Redirecting...`,
      });

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch {
      setStatus({
        type: "error",
        message: "Failed to create account. Please try again.",
      });
      setIsSubmitting(false);
    }
  };

  const handleSocialRegister = (provider) => {
    const demoName = `${provider} User`;
    const demoEmail = `${provider.toLowerCase()}.user@velora.com`;
    const sessionUser = { name: demoName, email: demoEmail };

    try {
      const existingUsersRaw = localStorage.getItem("velora_users");
      const users = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
      if (!users.some((u) => u.email === demoEmail)) {
        users.push({
          name: demoName,
          email: demoEmail,
          password: "social-login",
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem("velora_users", JSON.stringify(users));
      }

      localStorage.setItem("velora_currentUser", JSON.stringify(sessionUser));
      window.dispatchEvent(new Event("authChange"));

      setStatus({
        type: "success",
        message: `Signed up with ${provider} successfully! Redirecting...`,
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch {
      setStatus({
        type: "error",
        message: `Unable to register with ${provider}.`,
      });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 flex flex-col justify-center items-center px-4 py-12 text-left">
      <img
        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1800&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-900/75 to-blue-950/80" />

      {/* Back to Home */}
      <div className="relative z-10 w-full max-w-[450px] mb-4 text-left">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition cursor-pointer"
        >
          ← Back to Home
        </button>
      </div>

      <div className="relative z-10 w-full max-w-[450px] bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="text-3xl font-serif font-bold tracking-[4px] text-gray-900 block mb-2"
          >
            VELORA
          </Link>
          <p className="text-sm text-gray-500">
            Create an account to unlock your personalized luxury experience.
          </p>
        </div>

        {status.message && (
          <div
            className={`mb-4 rounded-xl p-3 text-sm font-medium flex items-center gap-2.5 border ${
              status.type === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle size={18} className="shrink-0 text-red-600" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-900">
              Full Name
            </label>
            <div className="flex h-12 items-center rounded-xl border border-gray-200 px-3 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <User size={18} className="shrink-0 text-gray-400" />
              <input
                placeholder="Enter your Full Name"
                className="w-full bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-900">
              Email Address
            </label>
            <div className="flex h-12 items-center rounded-xl border border-gray-200 px-3 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <Mail size={18} className="shrink-0 text-gray-400" />
              <input
                placeholder="Enter your Email"
                className="w-full bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-900">
              Password
            </label>
            <div className="flex h-12 items-center rounded-xl border border-gray-200 px-3 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <Lock size={18} className="shrink-0 text-gray-400" />
              <input
                placeholder="Create Password (min. 6 chars)"
                className="w-full bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs font-medium text-gray-500 hover:text-gray-800 transition cursor-pointer px-1"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-900">
              Confirm Password
            </label>
            <div className="flex h-12 items-center rounded-xl border border-gray-200 px-3 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <Lock size={18} className="shrink-0 text-gray-400" />
              <input
                placeholder="Confirm your Password"
                className="w-full bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-xs font-medium text-gray-500 hover:text-gray-800 transition cursor-pointer px-1"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Terms checkbox */}
          <label className="flex items-start gap-2.5 cursor-pointer text-sm text-gray-600">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span>
              I agree to the{" "}
              <span className="text-blue-600 font-medium hover:underline">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-blue-600 font-medium hover:underline">
                Privacy Policy
              </span>
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-12 w-full rounded-xl bg-gray-900 text-white font-medium text-sm transition hover:bg-black cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign In
            </Link>
          </p>

          {/* Divider */}
          <div className="relative my-2 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <span className="relative bg-white px-3 text-xs uppercase tracking-wider text-gray-500">
              Or Sign Up With
            </span>
          </div>

          {/* Social Logins */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleSocialRegister("Google")}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-gray-50 cursor-pointer"
            >
              <svg
                xmlSpace="preserve"
                style={{ enableBackground: "new 0 0 512 512" }}
                viewBox="0 0 512 512"
                y="0px"
                x="0px"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                xmlns="http://www.w3.org/2000/svg"
                id="Layer_1"
                width={20}
                version="1.1"
              >
                <path
                  d="M113.47,309.408L95.648,375.94l-65.139,1.378C11.042,341.211,0,299.9,0,256 c0-42.451,10.324-82.483,28.624-117.732h0.014l57.992,10.632l25.404,57.644c-5.317,15.501-8.215,32.141-8.215,49.456 C103.821,274.792,107.225,292.797,113.47,309.408z"
                  style={{ fill: "#FBBB00" }}
                />
                <path
                  d="M507.527,208.176C510.467,223.662,512,239.655,512,256c0,18.328-1.927,36.206-5.598,53.451 c-12.462,58.683-45.025,109.925-90.134,146.187l-0.014-0.014l-73.044-3.727l-10.338-64.535 c29.932-17.554,53.324-45.025,65.646-77.911h-136.89V208.176h138.887L507.527,208.176L507.527,208.176z"
                  style={{ fill: "#518EF8" }}
                />
                <path
                  d="M416.253,455.624l0.014,0.014C372.396,490.901,316.666,512,256,512 c-97.491,0-182.252-54.491-225.491-134.681l82.961-67.91c21.619,57.698,77.278,98.771,142.53,98.771 c28.047,0,54.323-7.582,76.87-20.818L416.253,455.624z"
                  style={{ fill: "#28B446" }}
                />
                <path
                  d="M419.404,58.936l-82.933,67.896c-23.335-14.586-50.919-23.012-80.471-23.012 c-66.729,0-123.429,42.957-143.965,102.724l-83.397-68.276h-0.014C71.23,56.123,157.06,0,256,0 C318.115,0,375.068,22.126,419.404,58.936z"
                  style={{ fill: "#F14336" }}
                />
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialRegister("Apple")}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-gray-50 cursor-pointer"
            >
              <svg
                xmlSpace="preserve"
                style={{ enableBackground: "new 0 0 22.773 22.773" }}
                viewBox="0 0 22.773 22.773"
                y="0px"
                x="0px"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                xmlns="http://www.w3.org/2000/svg"
                id="Capa_1"
                width={20}
                height={20}
                version="1.1"
              >
                <g>
                  <g>
                    <path d="M15.769,0c0.053,0,0.106,0,0.162,0c0.13,1.606-0.483,2.806-1.228,3.675c-0.731,0.863-1.732,1.7-3.351,1.573 c-0.108-1.583,0.506-2.694,1.25-3.561C13.292,0.879,14.557,0.16,15.769,0z" />
                    <path d="M20.67,16.716c0,0.016,0,0.03,0,0.045c-0.455,1.378-1.104,2.559-1.896,3.655c-0.723,0.995-1.609,2.334-3.191,2.334 c-1.367,0-2.275-0.879-3.676-0.903c-1.482-0.024-2.297,0.735-3.652,0.926c-0.155,0-0.31,0-0.462,0 c-0.995-0.144-1.798-0.932-2.383-1.642c-1.725-2.098-3.058-4.808-3.306-8.276c0-0.34,0-0.679,0-1.019 c0.105-2.482,1.311-4.5,2.914-5.478c0.846-0.52,2.009-0.963,3.304-0.765c0.555,0.086,1.122,0.276,1.619,0.464 c0.471,0.181,1.06,0.502,1.618,0.485c0.378-0.011,0.754-0.208,1.135-0.347c1.116-0.403,2.21-0.865,3.652-0.648 c1.733,0.262,2.963,1.032,3.723,2.22c-1.466,0.933-2.625,2.339-2.427,4.74C17.818,14.688,19.086,15.964,20.67,16.716z" />
                  </g>
                </g>
              </svg>
              <span>Apple</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;