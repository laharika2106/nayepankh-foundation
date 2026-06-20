import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Contact Us
          </h2>

          <p className="text-gray-600 mt-4">
            We'd love to hear from you. Get in touch with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div data-aos="fade-right" className="space-y-8">

            <div className="flex gap-5 items-center bg-gray-100 p-5 rounded-xl shadow hover:shadow-lg transition duration-300">
              <FaMapMarkerAlt className="text-blue-600 text-3xl" />

              <div>
                <h3 className="font-bold text-xl">Address</h3>
                <p className="text-gray-600">
                  New Delhi, India
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-center bg-gray-100 p-5 rounded-xl shadow hover:shadow-lg transition duration-300">
              <FaPhoneAlt className="text-blue-600 text-3xl" />

              <div>
                <h3 className="font-bold text-xl">Phone</h3>
                <p className="text-gray-600">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-center bg-gray-100 p-5 rounded-xl shadow hover:shadow-lg transition duration-300">
              <FaEnvelope className="text-blue-600 text-3xl" />

              <div>
                <h3 className="font-bold text-xl">Email</h3>
                <p className="text-gray-600">
                  contact@nayepankh.org
                </p>
              </div>
            </div>

            <div className="flex gap-6 pt-4">
              <FaFacebook className="text-3xl text-blue-600 cursor-pointer hover:scale-125 duration-300" />
              <FaInstagram className="text-3xl text-pink-500 cursor-pointer hover:scale-125 duration-300" />
              <FaLinkedin className="text-3xl text-blue-700 cursor-pointer hover:scale-125 duration-300" />
            </div>

          </div>

          {/* Map */}

          <iframe
            data-aos="fade-left"
            title="Google Map"
            className="rounded-3xl shadow-xl w-full h-[450px]"
            src="https://www.google.com/maps?q=New+Delhi&output=embed"
            loading="lazy"
          ></iframe>

        </div>

      </div>
    </section>
  );
}

export default Contact;