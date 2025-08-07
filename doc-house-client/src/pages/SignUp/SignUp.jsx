import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Swal from "sweetalert2";
import SocialLogin from "../../components/SocialLogin/SocialLogin";

const SignUp = () => {
    const { register, reset, handleSubmit } = useForm();
    const { user, loading, createNewUser, updateUserProfile } =useAuth();
    const axiosPublic=useAxiosPublic();

    const navigate=useNavigate();

    const onSubmit= (data) => {
      createNewUser(data.email, data.password)
      .then((result)=>{
        const loggedUser=result.user;
        console.log(loggedUser);
        updateUserProfile(data.name, data.photoUrl)
        .then(()=>{
          const userInfo={
            name:data.name,
            email:data.email,
            photoUrl:data.photoUrl,
          }
          axiosPublic.post("/users", userInfo)
          .then((res)=>{
            if(res.data.insertedId){
              reset();
              console.log("User Added To The Database.");
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "User Created Successfully",
                showConfirmButton: false,
                timer: 1500
              });

              navigate("/")
            }
          })
        })
        .catch((error)=>{
          console.error(error);
        })
      })
      .catch((error)=>{
        console.error(error);
        
      })
    };
  return (
    <div className="hero bg-base-200 min-h-screen px-4">
      <div className="hero-content flex-col gap-12 max-w-6xl mx-auto">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">SignUp now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                {...register("name", { required: true })}
                className="input input-bordered"
                placeholder="Enter Your Name"
                required
              />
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

              <label className="label">
                <span className="label-text">Photo Url</span>
              </label>
              <input
                type="text"
                name="photoUrl"
                {...register("photoUrl", { required: true })}
                className="input input-bordered"
                placeholder="Enter Your Photo Url"
                required
              />

              <label className="label">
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
                <Link to="/login" className="link link-hover text-sm">
                  Already Have An Account ? Login Now!
                </Link>
              </div>

              <button type="submit" className="btn btn-neutral mt-6 w-full">
                SignUp
              </button>
            </form>
            <SocialLogin></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp