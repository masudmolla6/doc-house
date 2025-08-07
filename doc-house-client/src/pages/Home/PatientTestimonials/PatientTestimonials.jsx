import { FaStar } from "react-icons/fa";
import useFeedback from "../../../hooks/useFeedback";

const PatientTestimonials = () => {
  const [feedbacks, refetch, loading] = useFeedback();

  return (
    <section className="bg-base-200 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          What Our Patients Say
        </h2>
        <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
          Here’s what some of our recent patients had to say about their
          experience with Doc House.
        </p>
      </div>

      {loading ? (
        <div className="text-center text-lg font-medium text-primary">
          Loading testimonials...
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {feedbacks.map((feedback) => (
            <div
              key={feedback._id}
              className="relative group bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 transform transition-transform duration-300 hover:-translate-y-3 hover:rotate-1 hover:shadow-2xl hover:border-primary"
            >
              {/* Glow Effect */}
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-primary rounded-full blur-xl opacity-20 z-0"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  {/* Avatar Letter */}
                  <div className="bg-neutral text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold text-lg shadow-md">
                    {feedback.name.charAt(0)}
                  </div>
                  <h4 className="text-lg font-semibold text-white">
                    {feedback.name}
                  </h4>
                </div>

                {/* Star Rating */}
                <div className="flex items-center mb-2 text-yellow-400">
                  {Array.from({ length: parseInt(feedback.rating) }).map(
                    (_, i) => (
                      <FaStar key={i} />
                    )
                  )}
                </div>

                {/* Message */}
                <p className="text-gray-100 text-sm leading-relaxed">
                  {feedback.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PatientTestimonials;
