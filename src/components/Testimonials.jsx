import { FaQuoteLeft } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Volunteer",
      message:
        "Working with NayePankh Foundation has been an inspiring journey. Seeing children smile after every program motivates me to contribute more.",
    },
    {
      name: "Rahul Verma",
      role: "Supporter",
      message:
        "Their dedication towards education and community development is truly remarkable. Every contribution creates a meaningful impact.",
    },
    {
      name: "Ananya Gupta",
      role: "Beneficiary",
      message:
        "Because of NayePankh Foundation, I received educational support that helped me continue my studies and achieve my dreams.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            What People Say
          </h2>

          <p className="text-gray-600 mt-4">
            Stories from volunteers, supporters, and beneficiaries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-3 hover:scale-105 duration-300"
            >
              <FaQuoteLeft className="text-blue-600 text-3xl mb-6" />

              <p className="text-gray-600 leading-7">
                "{item.message}"
              </p>

              <h3 className="mt-6 text-xl font-bold">
                {item.name}
              </h3>

              <p className="text-blue-600">
                {item.role}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;