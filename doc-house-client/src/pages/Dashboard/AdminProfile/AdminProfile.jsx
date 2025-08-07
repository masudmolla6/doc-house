import useMyData from "../../../hooks/useMyData";

const AdminProfile = () => {
        const [myData, isLoading, isError, error] = useMyData();

        if (isLoading)
          return (
            <div className="min-h-screen flex justify-center items-center">
              <span className="loading loading-bars loading-lg text-primary"></span>
            </div>
          );

        if (isError)
          return (
            <div className="min-h-screen flex justify-center items-center">
              <p className="text-red-500 text-lg">Error: {error.message}</p>
            </div>
          );
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <div className="card bg-base-100 shadow-xl w-full max-w-sm">
        <figure className="px-10 pt-10">
          <img
            src={
              myData?.photoUrl || "https://i.ibb.co/RDydLyz/default-profile.png"
            }
            alt="Profile"
            className="rounded-full w-32 h-32 object-cover border-4 border-primary shadow"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title text-2xl">{myData?.name}</h2>
          <p className="text-sm text-gray-500">{myData?.email}</p>
          <div className="badge badge-primary badge-outline mt-2">
            Role: {myData?.role || "User"}
          </div>
          <div className="card-actions mt-4">
            <button className="btn btn-primary">Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile