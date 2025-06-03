import { useState } from 'react';
import { FaEye, FaEyeSlash, FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log('Login with:', email, password);
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
  };

  const handleGithubLogin = () => {
    console.log('GitHub login clicked');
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
    </div>
  );
};

export default Login;
