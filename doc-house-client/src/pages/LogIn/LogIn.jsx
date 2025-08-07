import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import SocialLogin from "../../components/SocialLogin/SocialLogin";

const LogIn = () => {
  const {user, loginUser}=useAuth()
  const { register, reset, handleSubmit } = useForm();

  const navigate=useNavigate();
  const location=useLocation();

  const from = location?.state?.from?.pathname || "/";
  // console.log(location?.state?.From?.pathname);

  const onSubmit= (data) => {
    loginUser(data.email, data.password)
    .then((result)=>{
      const loggedUser=result.user;
      console.log(loggedUser);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Login Successfully.",
        showConfirmButton: false,
        timer: 1500
      });
      reset();
      navigate(from, {replace:true});
    })
    .catch((error)=>{
      console.error(error);
    })
  };

  return (
    <div className="hero bg-base-200 min-h-screen px-4">
      <div className="hero-content flex-col gap-12 max-w-6xl mx-auto">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                {...register("email", { required: true })}
                className="input input-bordered"
                placeholder="Enter Your Email"
                required
              />

              <label className="label mt-4">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                name="password"
                {...register("password", { required: true })}
                className="input input-bordered"
                placeholder="Enter Yout Password"
                required
              />

              <div className="mt-2">
                <Link to="/signup" className="link link-hover text-sm">
                  Don't Have An Account ? SignUp Now!
                </Link>
              </div>

              <button type="submit" className="btn btn-neutral mt-6 w-full">
                Login
              </button>
            </form>
            <SocialLogin></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogIn