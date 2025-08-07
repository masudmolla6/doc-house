import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/services/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setService(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex justify-center items-center">
        <span className="loading loading-dots loading-lg text-primary"></span>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-red-500 text-xl font-semibold">
        ❌ Service not found.
      </div>
    );
  }

  const {
    name,
    image,
    shortDesc,
    fullDesc,
    doctor: { name: doctorName, specialty, contact },
  } = service;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Card */}
      <div className="card lg:card-side bg-base-100 shadow-xl border border-base-200">
        {/* Left Side Image */}
        <figure className="lg:w-1/2 w-full h-full max-h-[400px] overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </figure>

        {/* Right Side Content */}
        <div className="card-body lg:w-1/2">
          <h2 className="card-title text-3xl text-primary font-bold">{name}</h2>
          <p className="text-lg text-gray-700">{shortDesc}</p>
          <p className="text-base-content">{fullDesc}</p>

          <div className="mt-4 border-t border-base-300 pt-4">
            <h3 className="text-xl font-semibold text-secondary mb-2">
              👨‍⚕️ Doctor In-Charge
            </h3>
            <div className="space-y-1 text-base">
              <p>
                <span className="font-semibold">Name:</span> {doctorName}
              </p>
              <p>
                <span className="font-semibold">Specialty:</span> {specialty}
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                <a href={`tel:${contact.phone}`} className="link link-primary">
                  {contact.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="link link-primary"
                >
                  {contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="card-actions mt-6">
            <button className="btn btn-primary rounded-full text-white text-lg px-6">
              Book Appointment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
