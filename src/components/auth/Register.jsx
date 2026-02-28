import { useState } from "react";
import { Eye, EyeOff, Github, Chrome } from "lucide-react";
import { Link } from "react-router-dom";

export default function Register() {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const passwordStrength =
    userDetails.password.length < 6
      ? "w-1/4 bg-red-500"
      : userDetails.password.length < 10
      ? "w-2/4 bg-yellow-500"
      : "w-full bg-green-500";

  const validateForm = () => {
    const errors = {};

    if (userDetails.name.trim().length < 3) {
      errors.name = "Full name must be at least 3 characters long.";
    }

    if (!/^\S+@\S+\.\S+$/.test(userDetails.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        userDetails.password
      )
    ) {
      errors.password =
        "Password must be at least 8 characters, include upper, lower, number, & special character.";
    }

    if (userDetails.password !== userDetails.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setLoading(true);

      // Simulate API request
      setTimeout(() => {
        setLoading(false);

        // ✅ Save User to LocalStorage
        localStorage.setItem("registeredUser", JSON.stringify(userDetails));

        console.log("Registration Successful:", userDetails);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-indigo-600 rounded-full mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              name="name"
              value={userDetails.name}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500"
            />

            {formErrors.name && (
              <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={userDetails.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500"
            />

            {formErrors.email && (
              <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Password</label>

            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={userDetails.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500"
              />

              <button
                type="button"
                className="absolute inset-y-0 right-3 text-gray-500"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {formErrors.password && (
              <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>
            )}
          </div>

          {/* Password Strength */}
          <div className="w-full h-2 bg-gray-200 rounded-lg overflow-hidden">
            <div className={`h-full ${passwordStrength}`} />
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                value={userDetails.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500"
              />

              <button
                type="button"
                className="absolute inset-y-0 right-3 text-gray-500"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {formErrors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {formErrors.confirmPassword}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            disabled={loading}
            className={`w-full bg-indigo-600 text-white py-2 rounded-lg 
            ${loading ? "opacity-50" : "hover:bg-indigo-700"}`}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center space-x-2">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-xs text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}