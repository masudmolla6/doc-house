import { Link } from "react-router-dom";
import "./Banner.css";

const Banner = () => {
  return (
    <div className="bg-blue-600 text-white h-[60vh] flex flex-col justify-center items-start px-8 md:px-20">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Your Health, Our Priority
      </h1>
      <p className="text-lg md:text-xl mb-6 max-w-xl">
        Find trusted doctors and book your appointment with ease.
      </p>
      <Link className="bg-white text-blue-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition">
        Book Appointment
      </Link>
    </div>
  );
};

export default Banner;
