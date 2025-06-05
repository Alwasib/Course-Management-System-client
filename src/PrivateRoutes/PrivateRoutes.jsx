import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <p className='text-center my-12'><span className="loading loading-spinner   text-green-800 loading-xl"></span></p>;

  if (!user) {
    return <Navigate to="/course/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoutes;
