import { FaUserFriends } from "react-icons/fa";

function Volunteer() {
  return (
    <section className="py-20 bg-gray-50" id="volunteer">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <FaUserFriends className="text-5xl text-blue-600 mx-auto" />
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-800">
            Become a Volunteer
          </h2>

          <p className="text-gray-600 mt-4">
            Join our mission and help create a better future for everyone.
          </p>
        </div>

        <form className="max-w-3xl mx-auto mt-12 bg-white p-8 rounded-3xl shadow-xl">

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              className="border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Select Interest</option>
              <option>Education</option>
              <option>Healthcare</option>
              <option>Environment</option>
              <option>Women Empowerment</option>
              <option>Food Distribution</option>
            </select>

          </div>

          <textarea
            rows="5"
            placeholder="Tell us why you'd like to volunteer..."
            className="w-full mt-6 border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg text-lg font-semibold transition"
          >
            Join as Volunteer
          </button>

        </form>

      </div>
    </section>
  );
}
<form
  data-aos="fade-up"
  className="..."
></form>

export default Volunteer;