// components/Sliders.jsx
import Slider from "react-slick";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import './Slider.css';

import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.webp";
import slide3 from "../assets/slide3.webp";

const slides = [
  {
    title: "Learn Anytime, Anywhere",
    subtitle: "Empower your future with flexible learning",
    image: slide1,
  },
  {
    title: "Expert Instructors",
    subtitle: "Learn from industry professionals",
    image: slide2,
  },
  {
    title: "Join Our Community",
    subtitle: "Connect and grow with peers worldwide",
    image: slide3,
  },
];

// 🔹 Custom Arrow Components
const NextArrow = ({ onClick }) => (
  <div className="custom-arrow next" onClick={onClick}>
    <FaArrowRight />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="custom-arrow prev" onClick={onClick}>
    <FaArrowLeft />
  </div>
);

const Sliders = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="slider-wrapper rounded-lg">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div
              className="slide"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="overlay" />
              <motion.div
                className="text-container"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
              </motion.div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Sliders;
