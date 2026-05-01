// import React, { useContext, useEffect, useState } from "react";
// import { useLoaderData } from "react-router-dom";
// import { AuthContext } from "../AuthProvider/AuthProvider";
// import axios from "axios";
// import Navbar from "../Components/Navbar";
// import Footer from "../Components/Footer";
// import useTitle from "../hooks/useTitle";
// import { toast } from "react-toastify";

// const CourseDetails = () => {
//   useTitle("Course Details");

//   const course = useLoaderData();
//   const { user } = useContext(AuthContext);

//   const [enrolled, setEnrolled] = useState(false);
//   const [reviews, setReviews] = useState([]);
//   const [newReview, setNewReview] = useState("");
//   const [rating, setRating] = useState(5);
//   const [seatsLeft, setSeatsLeft] = useState(course.totalSeats || 0);

//   useEffect(() => {
//     if (user) {
//       axios
//         .get(`https://assignment-eleven-server-psi.vercel.app/enroll/status?email=${user.email}&courseId=${course._id}`)
//         .then((res) => {
//           setEnrolled(res.data.enrolled);
//         })
//         .catch((err) => console.error(err));
//     }

//     axios
//       .get(`https://assignment-eleven-server-psi.vercel.app/reviews/${course._id}`)
//       .then((res) => setReviews(res.data))
//       .catch((err) => console.error(err));

//     axios
//       .get(`https://assignment-eleven-server-psi.vercel.app/enrollments/${course._id}`)
//       .then((res) => {
//         const count = res.data.count;
//         setSeatsLeft((course.totalSeats || 0) - count);
//       })
//       .catch((err) => console.error(err));
//   }, [user, course._id, course.totalSeats]);

//   const handleEnroll = () => {
//     if (!user) return;

//     axios
//       .post("https://assignment-eleven-server-psi.vercel.app/enroll", {
//         email: user.email,
//         courseId: course._id,
//       })
//       .then((res) => {
//         if (res.data?.message === "Already Enrolled") {
//           toast("You are already enrolled in this course.");
//           setEnrolled(true);
//         } else if (res.data?.message === "No seats left") {
//           toast("No seats left");
//         } else {
//           toast("Successfully enrolled!");
//           setEnrolled(true);
//           setSeatsLeft(seatsLeft - 1);
//         }
//       })
//       .catch((err) => console.error(err));
//   };

//   const handleReviewSubmit = (e) => {
//     e.preventDefault();

//     if (!user || !newReview) return;

//     const reviewData = {
//       courseId: course._id,
//       email: user.email,
//       name: user.displayName || "Anonymous",
//       comment: newReview,
//       rating: parseInt(rating),
//     };

//     axios
//       .post("https://assignment-eleven-server-psi.vercel.app/reviews", reviewData)
//       .then(() => {
//         setReviews([...reviews, reviewData]);
//         setNewReview("");
//         setRating(5);
//         toast("Review submitted");
//       })
//       .catch((err) => console.error(err));
//   };

//   return (
//     <div>
//       <Navbar />

//       <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded mt-6">
//         <h1 className="text-3xl font-bold mb-4">{course.title}</h1>

//         <img className="w-full h-64 object-cover rounded mb-4" src={course.imageUrl} alt="" />
//         <p className="text-gray-600 mb-2">{course.description}</p>
//         <p className="mb-2 font-semibold">Instructor: {course.instructor}</p>
//         <p className="mb-2">Duration: {course.duration}</p>
//         <p className="mb-2">Price: ${course.price}</p>
//         <p className="mb-4 font-semibold">
//           {seatsLeft > 0 ? `${seatsLeft} seats left` : "No seats left"}
//         </p>

//        {user ? (
//   enrolled ? (
//     <button
//       className="px-4 py-2 bg-gray-400 text-white rounded cursor-not-allowed"
//       disabled
//     >
//       Enrolled
//     </button>
//   ) : seatsLeft === 0 ? (
//     <p className="text-red-500 font-bold">No seats left</p>
//   ) : (
//     <button
//       className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
//       onClick={handleEnroll}
//     >
//       Enroll Now ({seatsLeft} left)
//     </button>
//   )
// ) : (
//   <p className="text-red-500">Please login to enroll.</p>
// )}

//       </div>

//       <div className="max-w-4xl mx-auto p-6 mt-6 bg-gray-50 rounded">
//         <h2 className="text-2xl font-semibold mb-4">Reviews</h2>

//         {reviews.length === 0 ? (
//           <p>No reviews yet.</p>
//         ) : (
//           reviews.map((review, i) => (
//             <div key={i} className="mb-4 border-b pb-2">
//               <p className="font-semibold">{review.name}</p>
//               <p className="text-sm text-yellow-600">Rating: {review.rating}/5</p>
//               <p>{review.comment}</p>
//             </div>
//           ))
//         )}

//         {user && (
//           <form onSubmit={handleReviewSubmit} className="mt-6">
//             <textarea
//               className="w-full p-2 border rounded"
//               rows={3}
//               placeholder="Write your review..."
//               value={newReview}
//               onChange={(e) => setNewReview(e.target.value)}
//               required
//             ></textarea>
//             <div className="flex items-center mt-2">
//               <label className="mr-2">Rating:</label>
//               <select
//                 value={rating}
//                 onChange={(e) => setRating(e.target.value)}
//                 className="border p-1 rounded"
//               >
//                 {[5, 4, 3, 2, 1].map((r) => (
//                   <option key={r} value={r}>
//                     {r}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <button
//               type="submit"
//               className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               Submit Review
//             </button>
//           </form>
//         )}
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default CourseDetails;
import React, { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../AuthProvider/AuthProvider";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import useTitle from "../hooks/useTitle";
import { toast } from "react-toastify";

const CourseDetails = () => {
  useTitle("Course Details");

  const course = useLoaderData();
  const { user } = useContext(AuthContext);

  const [enrolled, setEnrolled] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(5);
  const [seatsLeft, setSeatsLeft] = useState(course.totalSeats || 0);
  const [loadingEnrollStatus, setLoadingEnrollStatus] = useState(true);

  useEffect(() => {
    // Check if user enrolled
    if (user) {
      setLoadingEnrollStatus(true);
      axios
        .get(`https://assignment-eleven-server-psi.vercel.app/enroll/status?email=${user.email}&courseId=${course._id}`)
        .then((res) => {
          setEnrolled(res.data.enrolled);
          setLoadingEnrollStatus(false);
        })
        .catch((err) => {
          console.error(err);
          setLoadingEnrollStatus(false);
        });
    } else {
      setEnrolled(false);
      setLoadingEnrollStatus(false);
    }

    // Fetch reviews for this course
    axios
      .get(`https://assignment-eleven-server-psi.vercel.app/reviews/${course._id}`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error(err));

    // Fetch enrollment count and calculate seats left
    axios
      .get(`https://assignment-eleven-server-psi.vercel.app/enrollments/${course._id}`)
      .then((res) => {
        const count = res.data.count;
        setSeatsLeft((course.totalSeats || 0) - count);
      })
      .catch((err) => console.error(err));
  }, [user, course._id, course.totalSeats]);

  // New toggle enroll/unenroll handler
  const handleEnrollToggle = () => {
    if (!user) {
      toast("Please login to enroll or unenroll.");
      return;
    }

    if (enrolled) {
      // User is enrolled, so remove enrollment (unenroll)
      axios
        .delete("https://assignment-eleven-server-psi.vercel.app/enroll", {
          data: { email: user.email, courseId: course._id },
        })
        .then(() => {
          toast.success("You have been unenrolled from this course.");
          setEnrolled(false);
          setSeatsLeft(seatsLeft + 1);
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to unenroll. Please try again.");
        });
    } else {
      // User is not enrolled, so enroll
      if (seatsLeft <= 0) {
        toast.error("No seats left");
        return;
      }

      axios
        .post("https://assignment-eleven-server-psi.vercel.app/enroll", {
          email: user.email,
          courseId: course._id,
        })
        .then(() => {
          toast.success("Successfully enrolled!");
          setEnrolled(true);
          setSeatsLeft(seatsLeft - 1);
        })
        .catch((err) => {
          console.error(err);
          toast.error("Enrollment Limit reached");
        });
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      toast("Please login to submit a review.");
      return;
    }
    if (!newReview.trim()) {
      toast.warning("Please write a review.");
      return;
    }

    const reviewData = {
      courseId: course._id,
      email: user.email,
      name: user.displayName || "Anonymous",
      comment: newReview,
      rating: parseInt(rating),
    };

    axios
      .post("https://assignment-eleven-server-psi.vercel.app/reviews", reviewData)
      .then(() => {
        setReviews([...reviews, reviewData]);
        setNewReview("");
        setRating(5);
        toast.success("Review submitted");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to submit review");
      });
  };

  return (
    <div>
      <Navbar />

      <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded mt-6">
        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
        <img className="w-full h-64 object-cover rounded mb-4" src={course.imageUrl} alt="" />
        <p className="mb-2"><strong>Description:</strong> {course.description}</p>
        <p className="mb-2"><strong>Instructor:</strong> {course.instructor}</p>
        <p className="mb-2"><strong>Total Seats:</strong> {course.totalSeats}</p>
        <p className="mb-4"><strong>Seats Left:</strong> {seatsLeft}</p>

        {!user && (
          <button disabled className="btn btn-disabled mb-4">
            Login to Enroll
          </button>
        )}

        {user && loadingEnrollStatus && (
          <button disabled className="btn btn-loading mb-4">
            Checking Enrollment...
          </button>
        )}

        {user && !loadingEnrollStatus && (
          <button
            onClick={handleEnrollToggle}
            className={`btn mb-4 ${
              enrolled ? "btn-error" : seatsLeft > 0 ? "btn-primary" : "btn-disabled"
            }`}
            disabled={!user || (!enrolled && seatsLeft <= 0)}
          >
            {enrolled ? "Unenroll" : seatsLeft > 0 ? "Enroll Now" : "No seats left"}
          </button>
        )}

        <hr className="my-6" />

        <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
        {reviews.length === 0 && <p>No reviews yet.</p>}
        <ul className="mb-6">
          {reviews?.map((review, idx) => (
            <li key={idx} className="mb-3 border-b pb-2">
              <p><strong>{review.name}</strong> ({review.rating}/5)</p>
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>

        {user ? (
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Your Review</label>
              <textarea
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                className="w-full border rounded p-2"
                rows={4}
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="border rounded p-2"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </form>
        ) : (
          <p>Please login to submit a review.</p>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CourseDetails;
