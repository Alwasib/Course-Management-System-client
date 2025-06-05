import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { toast } from 'react-toastify';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaEye, FaEyeSlash } from 'react-icons/fa';
import useTitle from '../hooks/useTitle'
const Registration = () => {
    useTitle("Registration Page")
  const { registerUser, googleLogin, githubLogin, updateUserProfile } = useContext(AuthContext);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const photo = e.target.photo.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    setError('');
    setSuccess('');

    // Password validation
    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[^A-Za-z0-9]/.test(password) ||
      password.includes(email)
    ) {
      return setError("Password must be strong and not include email.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    // Register user with email and password
    registerUser(email, password)
      .then((userCredential) => {
        // Update user profile (name, photo)
        return updateUserProfile(name, photo);
      })
      .then(() => {
        setSuccess("Registration Successful!");
        toast.success("Registration Successful");
        navigate("/");  // Redirect home after registration
      })
      .catch((err) => {
        setError(err.message);
        toast.error("Registration Failed");
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow rounded bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form onSubmit={handleRegister}>

        <div className="mb-4">
          <label>Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="Your full name"
          />
        </div>

        <div className="mb-4">
          <label>Photo URL</label>
          <input
            type="text"
            name="photo"
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="Photo URL"
          />
        </div>

        <div className="mb-4">
          <label>Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="Your email"
          />
        </div>

        <div className="mb-4 relative">
          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8 text-gray-600"
            tabIndex={-1}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <div className="mb-4 relative">
          <label>Confirm Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="Confirm password"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-8 text-gray-600"
            tabIndex={-1}
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {error && <p className="text-red-600 mb-3">{error}</p>}
        {success && <p className="text-green-600 mb-3">{success}</p>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Register
        </button>
        <p className='text-gray-500 mt-2'>
              Already Have An Account?
              <Link to="/course/login"><span className='text-blue-600'> Login</span></Link>
            </p>

        <div className="my-4 text-center">Or Register with</div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => {
              googleLogin()
                .then(() => {
                  navigate("/");
                  toast.success("Google Registration Successful");
                })
                .catch((err) => {
                  setError(err.message);
                  console.log(err.message)
                  toast.error("Registration Failed");
                });
            }}
            className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-gray-100"
          >
            <FcGoogle /> Google
          </button>

        <button
  onClick={() => {
    githubLogin()
      .then(() => {
        navigate("/");
        toast.success("Github Registration Successful");
      })
      .catch((error) => {
        if (error.code === 'auth/account-exists-with-different-credential') {
          const pendingCred = error.credential;
          const email = error.customData.email;
          toast.error(`An account already exists with the email ${email} using a different sign-in method.`);
        } else {
          setError(error.message);
          toast.error("Registration Failed");
        }
      });
  }}
  className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-gray-100"
>
  <FaGithub /> GitHub
</button>
        </div>

        <div className="flex justify-center mt-4">
          <Link to="/">
            <button className="btn bg-green-600 text-white border-none shadow-none my-4">
              Back to Home
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Registration;
