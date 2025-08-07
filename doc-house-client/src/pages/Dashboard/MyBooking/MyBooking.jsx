import useBookings from "../../../hooks/useBookings";

const MyBooking = () => {
  const [bookings, loading, refetch] = useBookings();

  if (loading) {
    return (
      <div className="text-center py-10 text-xl font-semibold">
        <span className="loading loading-bars loading-lg text-primary"></span>
        <p className="mt-2">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="p-5">
      <h2 className="text-3xl font-bold mb-8 text-center text-primary">
        📅 My Bookings
      </h2>

      {bookings?.length === 0 ? (
        <div className="text-center text-gray-500">No bookings found.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all"
            >
              <div className="card-body">
                <h3 className="card-title text-primary">
                  {booking.serviceName}
                </h3>

                <p>
                  <span className="font-semibold">📅 Date:</span> {booking.date}
                </p>
                <p>
                  <span className="font-semibold">⏰ Time:</span> {booking.time}
                </p>

                <div className="divider my-2"></div>

                <p>
                  <span className="font-semibold">👤 Patient:</span>{" "}
                  {booking.patientName}
                </p>
                <p>
                  <span className="font-semibold">📧 Email:</span>{" "}
                  {booking.email}
                </p>
                <p>
                  <span className="font-semibold">📱 Phone:</span>{" "}
                  {booking.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBooking;
