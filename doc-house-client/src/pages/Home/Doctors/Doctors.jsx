import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router-dom";
import useDoctors from "../../../hooks/useDoctors";

const Doctors = () => {
  const [doctors, loading] = useDoctors();

  if (loading)
    return <p className="text-center text-white">Loading doctors...</p>;

  return (
    <div className="my-20 px-4">
      <h2 className="text-3xl font-bold text-center text-white mb-10">
        Our Top Doctors
      </h2>

      <Carousel
        showThumbs={false}
        infiniteLoop
        autoPlay
        interval={4000}
        showStatus={false}
      >
        {doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="bg-[#1f2937] p-6 rounded-xl text-center max-w-md mx-auto shadow-md"
          >
            <img
              src={doctor.photoUrl}
              alt={doctor.name}
              className="w-40 h-40 object-cover object-top rounded-full border-4 border-blue-500 mx-auto mb-4 shadow-lg"
            />
            <h3 className="text-xl text-white font-semibold">{doctor.name}</h3>
            <p className="text-blue-400">{doctor.specialty}</p>
            <Link to={`/doctors/${doctor._id}`}>
              <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-md transition duration-300">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Doctors;
