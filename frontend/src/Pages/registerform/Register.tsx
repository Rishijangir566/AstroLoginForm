import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import en from "../../components/Envirement/en"; 

// Interface for register form
interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert(en.register.passwordMismatch); // 👈 use from en
      return;
    }

    try {
      setIsLoading(true);
      const { name, email, password } = formData;
      const response = await axios.post(
        "/user/register",
        { name, email, password },
        { withCredentials: true }
      );
      if (response.status === 200) {
        alert(response.data.message);
        navigate("/");
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      alert(err.response?.data?.message || en.register.registerFailed); 
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="relative z-10 w-full max-w-sm sm:max-w-md">
        <div className="p-6 sm:p-8 rounded-2xl shadow-2xl text-white bg-white/10 backdrop-blur-xl border border-white/20">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              {en.register.title}
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={en.register.namePlaceholder}
                required
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-black/20 text-black focus:ring-2 focus:ring-purple-400"
              />
            </div>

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
                placeholder={en.register.emailPlaceholder}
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
                placeholder={en.register.passwordPlaceholder}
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

            {/* Confirm Password */}
            <div className="group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder={en.register.confirmPasswordPlaceholder}
                required
                className="w-full pl-12 pr-12 py-3 rounded-2xl bg-white/5 border border-black/20 text-black focus:ring-2 focus:ring-purple-400"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-black/60"
              >
                {showConfirmPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105 transition-transform"
            >
              {isLoading ? en.register.creatingAccount : en.register.registerButton}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-black/70">
              {en.register.haveAccount}{" "}
              <Link to="/" className="text-purple-300 font-semibold underline">
                {en.register.login}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
