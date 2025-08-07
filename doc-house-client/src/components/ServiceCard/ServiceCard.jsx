import { useState } from "react";
import BookingModal from "../BookingModal/BookingModal";

const ServiceCard = ({ service, selectedDate }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="bg-white w-full max-w-xs mx-auto rounded-xl border border-gray-200 shadow hover:shadow-md transition cursor-pointer"
      >
        {/* Image wrapper with fixed aspect ratio */}
        <div className="w-full aspect-[4/3] overflow-hidden rounded-t-xl bg-gray-100">
          <img
            src={service.image || "/default-service.jpg"}
            alt={service.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="p-3">
          <h3 className="text-base font-semibold text-gray-800 mb-1">
            {service.name}
          </h3>
          <p className="text-sm text-gray-600">
            Doctor:{" "}
            <span className="text-gray-700 font-medium">
              {service.doctor.name || "N/A"}
            </span>
          </p>
        </div>
      </div>

      {showModal && (
        <BookingModal
          service={service}
          date={selectedDate}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default ServiceCard;
