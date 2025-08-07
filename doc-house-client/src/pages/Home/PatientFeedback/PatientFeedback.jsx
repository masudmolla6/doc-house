import { useForm } from "react-hook-form";
import { FaStar } from "react-icons/fa";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import Swal from "sweetalert2";
import useFeedback from "../../../hooks/useFeedback";

const PatientFeedback = () => {
  const axiosPublic=useAxiosPublic();
  const [,refetch]=useFeedback();

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async(data) => {
    // console.log("Feedback Submitted:", data);
    const feedbackInfo = {
      name: data.name,
      email: data.email,
      rating: data.rating,
      message: data.message,
    };
    console.log(feedbackInfo);

    const res = await axiosPublic.post("/feedback", feedbackInfo);
    console.log(res)
    if(res.data.insertedId){
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Successfully Added Feedback.",
        showConfirmButton: false,
        timer: 1500,
      });
      refetch();
      reset();
    }
  };

  return (
    <section className="bg-base-200 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Give Your Feedback</h2>
        <p className="text-gray-500 mt-2">
          Your opinion helps us improve patient care and service quality.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-base-100 p-8 rounded-2xl shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name */}
          <div>
            <label className="label font-semibold">Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              placeholder="Enter your name"
              className="input input-bordered w-full"
            />
          </div>

          {/* Email */}
          <div>
            <label className="label font-semibold">Email (optional)</label>
            <input
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              className="input input-bordered w-full"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="label font-semibold">Rating</label>
            <select
              {...register("rating", { required: true })}
              className="select select-bordered w-full"
            >
              <option value="">Select Rating</option>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Star{num > 1 && "s"}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="label font-semibold">Your Feedback</label>
            <textarea
              {...register("message", { required: true })}
              placeholder="Write your experience..."
              className="textarea textarea-bordered w-full h-32"
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-neutral w-full">
            Submit Feedback
          </button>
        </form>
      </div>
    </section>
  );
};

export default PatientFeedback;
