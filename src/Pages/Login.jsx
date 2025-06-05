import { useContext, useState } from 'react';
import { FaEye, FaEyeSlash, FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { toast } from 'react-toastify';
import useTitle from '../hooks/useTitle'
const Login = () => {
    useTitle("Login page")
  const { loginUser, googleLogin, githubLogin } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setError("");

    loginUser(email, password)
      .then(() => {
        navigate(from, { replace: true });
        toast("Login Successfully");
      })
      .catch((err) => {
        setError(err.message);
        toast("Login Failed");
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        navigate(from, { replace: true });
        toast("Google Login Successfully");
      })
      .catch((err) => {
        setError(err.message);
        toast("Google Login Failed");
      });
  };

  const handleGithubLogin = () => {
    githubLogin()
      .then(() => {
        navigate(from, { replace: true });
        toast("GitHub Login Successfully");
      })
      .catch((error) => {
        if (error.code === 'auth/account-exists-with-different-credential') {
          const pendingCred = error.credential;
          const email = error.customData.email;
          // Inform user about account conflict or provide linking options
          toast.error(`An account already exists with the email ${email}. Please use the associated login method.`);
          setError(`Account exists with different credential for email: ${email}`);
          // Optionally, you can store pendingCred and email in state for linking logic
        } else {
          setError(error.message);
          toast.error("GitHub Login Failed");
        }
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded shadow bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Login </h2>
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <label>Email</label>
          <input type="email" name="email" className="w-full border px-3 py-2 rounded" required />
        </div>

        <div className="mb-4 relative">
          <label>Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            className="w-full border px-3 py-2 rounded"
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-xl cursor-pointer"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
        <p className='text-gray-500 mt-2'>
          Don't Have An Account?
          <Link to="/course/registration"><span className='text-blue-600'> Register</span></Link>
        </p>
      </form>

      <div className="my-4 text-center">Or Login with</div>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleGoogleLogin}
          className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-gray-100"
        >
          <FcGoogle /> Google
        </button>

        <button
          onClick={handleGithubLogin}
          className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-gray-100"
        >
          <FaGithub /> GitHub
        </button>
      </div>
      <div className="flex justify-center">
        <Link to="/">
          <button className='btn bg-green-600 text-white border-none shadow-none my-4'>
            Back to Home
          </button>
        </Link>
      </div>

      {error && <p className="text-red-600 text-center mt-3">{error}</p>}
    </div>
  );
};

export default Login;
