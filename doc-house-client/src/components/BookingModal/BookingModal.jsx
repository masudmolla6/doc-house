import { useState } from "react";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Swal from "sweetalert2";

const BookingModal = ({ service, date, onClose }) => {
  const axiosPublic = useAxiosPublic();
  const [formData, setFormData] = useState({
    time: "",
    patientName: "",
    phone: "",
    email: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingData = {
      doctorId: service.doctorId,
      serviceName: service.name,
      date: date.toDateString(),
      ...formData,
    };

    try {
      const res = await axiosPublic.post("/appointment", bookingData);
      console.log(res.data);
      if(res.data.insertedId){
        Swal.fire({
          title: "Successfully Resived Appointment!",
          icon: "success",
          draggable: true,
        });
      }
      // Optional: Reset form or close modal after success
    } catch (error) {
      console.error("Booking failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-red-500 transition"
        >
          ×
        </button>

        {/* Modal Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Book Appointment:{" "}
          <span className="text-blue-600">{service.name}</span>
        </h2>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Readonly Inputs */}
          <input
            type="text"
            value={service.name}
            readOnly
            className="w-full bg-gray-100 border border-gray-300 text-gray-800 p-2 rounded-lg"
          />
          <input
            type="text"
            value={date.toDateString()}
            readOnly
            className="w-full bg-gray-100 border border-gray-300 text-gray-800 p-2 rounded-lg"
          />

          {/* Editable Inputs */}
          <input
            type="text"
            placeholder="Preferred Time (e.g., 10:30 AM)"
            className="w-full bg-white border border-gray-300 text-gray-800 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Patient Name"
            className="w-full bg-white border border-gray-300 text-gray-800 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setFormData({ ...formData, patientName: e.target.value })
            }
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full bg-white border border-gray-300 text-gray-800 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-white border border-gray-300 text-gray-800 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
