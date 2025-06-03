import { useState } from 'react';
import { Link } from 'react-router';

const Registration = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    // Password Validation
    const isLengthValid = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
    const containsEmail = password.includes(email);

    if (!isLengthValid) {
      return setError("Password must be at least 8 characters long.");
    }
    if (!hasUppercase) {
      return setError("Password must contain at least one uppercase letter.");
    }
    if (!hasLowercase) {
      return setError("Password must contain at least one lowercase letter.");
    }
    if (!hasNumber) {
      return setError("Password must contain at least one number.");
    }
    if (!hasSpecialChar) {
      return setError("Password must contain at least one special character.");
    }
    if (containsEmail) {
      return setError("Password cannot contain your email address.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    // If all checks pass
    setSuccess("Registration Successful!");
    console.log({ name, photo, email, password });
    // You can proceed with Firebase registration here
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow rounded bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form onSubmit={handleRegister}>
        <div className="mb-4">
          <label>Name</label>
          <input type="text" name="name" required className="w-full border px-3 py-2 rounded" />
        </div>
        <div className="mb-4">
          <label>Photo URL</label>
          <input type="text" name="photo" required className="w-full border px-3 py-2 rounded" />
        </div>
        <div className="mb-4">
          <label>Email</label>
          <input type="email" name="email" required className="w-full border px-3 py-2 rounded" />
        </div>
        <div className="mb-4">
          <label>Password</label>
          <input type="password" name="password" required className="w-full border px-3 py-2 rounded" />
        </div>
        <div className="mb-4">
          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" required className="w-full border px-3 py-2 rounded" />
        </div>

        {error && <p className="text-red-600 mb-3">{error}</p>}
        {success && <p className="text-green-600 mb-3">{success}</p>}

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>
        <div className="flex justify-center">
          <Link to="/">
            <button className='btn bg-green-600 text-white border-none shadow-none my-4'>
              Back to Home
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Registration;
