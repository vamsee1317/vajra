import { Eye, EyeOff, Github, Chrome } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {

    // State for form fields :


    const [userDetails, setUserDetails] = useState(
        {
            username: "",
            password: ""
        }
    );

    // Update state on input change

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({ ...prev, [name]: value }));
    }

    // Form errors state :
    const [formErrors, setFormErrors] = useState({});

    // console.log(userDetails);


    // Validation logic for above state values :


    const validateForm = ()=> {
        const errors = {};

        if(!/^[A-Z][a-z0-9]{2,10}$/.test(userDetails.username)) {
            errors.username = "Username must start with a capital letter and be 3-10 characters long.";
        }

        // Regex for password: Minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character
        if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(userDetails.password)) {
            errors.password = "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.";
        }

        return errors;
    }

    // Form submission handler

    const formSubmission = (e) => {
        e.preventDefault();

        const errors = validateForm();

        setFormErrors(errors);
        
        if(Object.keys(errors).length > 0) {
            // Handle errors (e.g., display error messages)
            console.log("Validation Errors:", errors);
        } else {
            // Proceed with form submission (e.g., API call)
               localStorage.setItem("userLogin", JSON.stringify(userDetails));
            console.log("Form submitted successfully with data:", userDetails);
        }


    }


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-indigo-600 rounded-full mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Login to continue</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={formSubmission}>
          
          {/* UserName */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">UserName</label>
            <input
              type="text"
              name="username"

              value={userDetails.username}

              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg 
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent 
              transition duration-200"
            />
            {/* {formErrors.username && <p className="text-red-500 text-xs mt-1">{formErrors.username}</p>} */}
            {/* use terinary for error and valid data */}
            {formErrors.username ? (
                <p className="text-red-500 text-xs mt-1">{formErrors.username}</p>
            ) : (
                userDetails.username && <p className="text-green-500 text-xs mt-1">Looks good!</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                type="password"
                name="password"
                value={userDetails.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent 
                transition duration-200"
              />
              {/* { formErrors.password && <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>} */}

                {/* use terinary for error and valid data */}
                {formErrors.password ? (
                    <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>
                ) : (
                    userDetails.password && <p className="text-green-500 text-xs mt-1">Looks good!</p>
                )}

              {/* Eye icon (static only) */}
              <button
                type="button"
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                <Eye size={18} />
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <a className="text-sm text-indigo-600 hover:underline" href="#">
              Forgot password?
            </a>
          </div>

          {/* Submit button */}
          <button
            className="w-full bg-indigo-600 text-white py-2 rounded-lg
            hover:bg-indigo-700 transition duration-200 font-medium"
          >
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center space-x-2">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-xs text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social login */}
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center border py-2 rounded-lg hover:bg-gray-100 transition duration-200 space-x-2">
            <Chrome size={18} />
            <span>Continue with Google</span>
          </button>

          <button className="w-full flex items-center justify-center border py-2 rounded-lg hover:bg-gray-100 transition duration-200 space-x-2">
            <Github size={18} />
            <span>Continue with GitHub</span>
          </button>
        </div>

        {/* Footer link */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <a className="text-indigo-600 hover:underline" href="#">
            
          </a>

          <Link className="text-indigo-600 hover:underline" to="/Register">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}





// const userInfo = ["Vamsee", 26, "India"];

// const employeeInfo = [...userInfo, "Software Engineer", "Tech Company"];

// console.log(employeeInfo); // ["Vamsee", 26, "India", "Software Engineer", "Tech Company"];


// // Spread Operator with Objects works little differently than arrays. It only copies enumerable properties, not the entire prototype chain. So if you have an object with methods or non-enumerable properties, those won't be copied over when you use the spread operator.

// const user = {
//     name: "Vamsee",
//     age: 26,
//     country: "India"
// };

// const employee = {
//     ...user,
//     profession: "Software Engineer",
//     company: "Tech Company",
//     name : "Vamsee Krishna" // This will overwrite the name property from user
// };

// console.log(employee.name); // "Vamsee Krishna"
// console.log(employee.company); // "Tech Company"

// const {name, company, ...restInfo} = employee;

// console.log(name); // "Vamsee Krishna"
// console.log(company); // "Tech Company"
// console.log(restInfo); // { age: 26, country: "India", profession: "Software Engineer" }