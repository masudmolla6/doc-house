import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import useServices from "../../hooks/useServices";
import banner from "../../assets/banner.jpg";

const Appointment = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [services, loading, refetch]=useServices();

  console.log(services);

  return (
    <div className="p-4 mt-20">
      {/* Top section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calendar */}
        <div className="shadow-xl p-4 rounded-xl bg-gray-50 border border-gray-200">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="!text-gray-800"
          />
        </div>

        {/* Service-related Image */}
        <div>
          <img
            src={banner}
            alt="Appointment Banner"
            className="rounded-xl shadow-xl"
          />
        </div>
      </div>

      {/* Services Section */}
      <h2 className="text-2xl font-bold mt-8 mb-4">Available Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service._id}
            service={service}
            selectedDate={selectedDate}
          />
        ))}
      </div>
    </div>
  );
};

export default Appointment;
