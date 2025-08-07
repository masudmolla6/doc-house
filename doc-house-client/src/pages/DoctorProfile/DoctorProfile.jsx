import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/doctors/${id}`)
      .then((res) => res.json())
      .then((data) => setDoctor(data))
      .catch((error) => {
        console.error("Error fetching doctor data:", error);
      });
  }, [id]);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto bg-slate-800 rounded-2xl shadow-lg p-8 md:p-12">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <img
            src={doctor?.photoUrl || "https://via.placeholder.com/150"}
            alt={doctor?.name || "Doctor"}
            className="w-48 h-48 rounded-full object-cover border-4 border-blue-500 shadow-md"
          />
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-bold text-blue-400">{doctor?.name}</h2>
            <p className="text-lg font-medium">{doctor?.specialty}</p>
            <p className="text-sm text-gray-300">{doctor?.qualifications}</p>
            <p>
              <span className="font-semibold">Experience:</span>{" "}
              {doctor?.experience || 0} years
            </p>
          </div>
        </div>

        <hr className="my-6 border-gray-600" />

        <div className="grid md:grid-cols-2 gap-6 text-sm md:text-base">
          <div>
            <p>
              <span className="font-semibold text-blue-300">Phone:</span>{" "}
              {doctor?.contact?.phone || "Not provided"}
            </p>
            <p>
              <span className="font-semibold text-blue-300">Email:</span>{" "}
              {doctor?.contact?.email || "Not provided"}
            </p>
            <p>
              <span className="font-semibold text-blue-300">Location:</span>{" "}
              {doctor?.location || "Not specified"}
            </p>
            <p>
              <span className="font-semibold text-blue-300">Office Hours:</span>{" "}
              {doctor?.officeHours || "9AM - 5PM (default)"}
            </p>
          </div>
          <div>
            <p>
              <span className="font-semibold text-blue-300">Services:</span>{" "}
              {doctor?.services?.join(", ") ||
                "General Consultation, Diagnosis, Treatment"}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-2">
            About Doctor
          </h3>
          <p className="text-gray-200 leading-relaxed">
            {doctor?.bio || "No description available."}
          </p>
        </div>

        <div className="mt-8 text-center">
          <Link to="/">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-full transition duration-300">
              ⬅️ Back to Doctors
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
