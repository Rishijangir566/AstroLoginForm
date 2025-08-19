import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import en from "../../components/Envirement/en"

interface LoginForm {
  email: string;
  password: string;
}

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setIsLoading(true);
      const response = await axios.post("/user/login", formData, {
        withCredentials: true,
      });
      if (response.status === 200) {
        alert(response.data.message);
        navigate("/dashboard");
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      alert(err.response?.data?.message || en.login.loginFailed);
    } finally {
      setIsLoading(false);
    }
  }

  function handleGoogleLogin() {
    const clientId = import.meta.env.VITE_LINKEDIN_CLIENT_ID;
    const redirectUri = `${window.location.origin}/google/callback`;
    const scope =
      "https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile";
    const responseType = "code";
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=${responseType}&scope=${encodeURIComponent(
      scope
    )}&access_type=offline`;
    window.location.href = authUrl;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="relative z-10 w-full max-w-sm sm:max-w-md">
        <div className="p-6 sm:p-8 rounded-2xl shadow-2xl text-black bg-white/10 backdrop-blur-xl border border-black/20">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              {en.login.title}
            </h2>

            <button
              className="px-3 py-1 my-2 mx-auto w-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border border-gray-300 hover:bg-gray-100 transition-all duration-300 hover:scale-110 shadow-md flex items-center justify-center"
              onClick={handleGoogleLogin}
            >
              <span className="text-xl font-bold text-white">
                {en.login.googleLogin}
              </span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={en.login.emailPlaceholder}
                required
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-black/20 text-black focus:ring-2 focus:ring-purple-400"
              />
            </div>

            {/* Password */}
            <div className="group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={en.login.passwordPlaceholder}
                required
                className="w-full pl-12 pr-12 py-3 rounded-2xl bg-white/5 border border-black/20 text-black focus:ring-2 focus:ring-purple-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-black/60"
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105 transition-transform"
            >
              {isLoading ? en.login.signingIn : en.login.loginButton}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-black/70">
              {en.login.noAccount}{" "}
              <Link
                to="/register"
                className="text-purple-300 font-semibold underline"
              >
                {en.login.register}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
