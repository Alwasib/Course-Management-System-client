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
import AddCourses from "../Pages/AddCourses";
import PrivateRoutes from "../PrivateRoutes/PrivateRoutes";
import Courses from "../Pages/Courses";
import CourseDetails from "../Pages/courseDetails";
import ManageCourses from "../Pages/ManageCourses";
import EditCourses from "../Pages/EditCourses";
import EnrolledCourses from "../Pages/EnrolledCourse";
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
     path:'/courses',
     element:<Courses></Courses>,
     loader: ()=>fetch('https://assignment-eleven-server-psi.vercel.app/courses')
  },
  {
      path:'/addCourses',
      element:<PrivateRoutes><AddCourses></AddCourses></PrivateRoutes>
  },
  {
    path:'/course/:id',
    element:<CourseDetails></CourseDetails>,
     loader: ({ params }) =>fetch(`https://assignment-eleven-server-psi.vercel.app/courses/${params.id}`)
  },
  {
    path:'/manageCourses',
    element:<PrivateRoutes><ManageCourses></ManageCourses></PrivateRoutes>,
    //  loader: ({ params }) => fetch(`https://assignment-eleven-server-psi.vercel.app/courses/${params.id}`)
  },
  {
    path:'/edit-course/:id',
    element:<PrivateRoutes><EditCourses></EditCourses></PrivateRoutes>
  },
  {
    path:'/enroll',
    element:<PrivateRoutes><EnrolledCourses></EnrolledCourses></PrivateRoutes>
  },
  {
    path:'/*',
    element:<Error></Error>
  }
]);

export default router