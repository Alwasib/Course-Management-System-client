import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Layout from "../Layout/Layout";
import Banner from "../Components/Banner";
import AuthLayout from "../Pages/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Registration";
import Registration from "../Pages/Registration";
import Error from "../Pages/Error";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children:[
        {
            path:"/",
            element:<Banner></Banner>
        }
    ]
  },
  {
    path: '/course',
    element:<AuthLayout></AuthLayout>,
    children:[
        {
            path:"/course/login",
            element:<Login></Login>
        },
         {
            path:"/course/registration",
            element:<Registration></Registration>
        }
      ]
  },
  {
    path:'/*',
    element:<Error></Error>
  }
]);

export default router