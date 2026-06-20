function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900"
              alt="About NayePankh"
              className="rounded-3xl shadow-xl w-full"
            />
          </div>

          {/* Content */}
          <div data-aos="fade-left">

            <h4 className="text-blue-600 font-semibold uppercase tracking-widest">
              About Us
            </h4>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
              Giving Every Child a Better Future
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              NayePankh Foundation is a non-profit organization dedicated to
              improving lives through education, healthcare, women empowerment,
              digital literacy, and community development.
            </p>

            <p className="mt-4 text-gray-600 leading-8">
              We believe every child deserves equal opportunities. Together
              with volunteers and supporters, we work to create a brighter
              tomorrow for underprivileged communities.
            </p>

            <button className="mt-8 bg-blue-600 hover:bg-blue-700 hover:scale-105 duration-300 text-white px-8 py-3 rounded-full shadow-lg">
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;