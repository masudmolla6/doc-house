import { useState } from "react";
import { Link } from "react-router-dom";
import useServices from "../../hooks/useServices";

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const [services, loading, refetch] = useServices();

  if (loading) return <div>Loading services...</div>;
  if (!services || services.length === 0) return <div>No services found.</div>;

  const current = services[activeService] || services[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 mt-10">
      <h2 className="text-4xl font-bold text-center mb-10 text-primary">
        Our Specialized Services
      </h2>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {services.map((s, index) => (
          <button
            key={s._id || s.id}
            onClick={() => setActiveService(index)}
            className={`btn btn-sm md:btn-md rounded-full ${
              activeService === index
                ? "btn-primary text-white shadow-md"
                : "btn-outline btn-primary"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="card lg:card-side bg-base-100 shadow-xl">
        <figure className="lg:w-1/2">
          <img
            src={current.image}
            alt={current.name}
            className="w-full h-64 md:h-full object-cover"
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <h3 className="card-title text-2xl text-primary">{current.name}</h3>
          <p className="text-xl">{current.shortDesc}</p>
          <p>{current.fullDesc}...</p>
          <div className="card-actions justify-end">
            <Link to={`/services/${current._id}`}>
              <button className="btn btn-primary mt-4">More Details →</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
