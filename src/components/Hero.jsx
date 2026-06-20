function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-blue-700 flex items-center justify-center"
    >
      <div
        data-aos="zoom-in"
        className="text-center text-white px-6 max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold">
          Empowering Lives Through
          <span className="text-yellow-300"> Education</span>
        </h1>

        <p className="mt-6 text-xl">
          Together we create brighter futures for every child.
        </p>

        <div className="mt-10 flex gap-5 justify-center">
          <button className="bg-yellow-400 text-black px-8 py-4 rounded-full">
            Become a Volunteer
          </button>

          <button className="border border-white px-8 py-4 rounded-full">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;