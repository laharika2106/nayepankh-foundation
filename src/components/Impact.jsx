import {
  FaUserGraduate,
  FaHandsHelping,
  FaSchool,
  FaCalendarCheck,
} from "react-icons/fa";

function Impact() {
  const stats = [
    {
      icon: <FaUserGraduate size={40} />,
      number: "5000+",
      title: "Students Supported",
    },
    {
      icon: <FaHandsHelping size={40} />,
      number: "200+",
      title: "Active Volunteers",
    },
    {
      icon: <FaSchool size={40} />,
      number: "75+",
      title: "Communities Reached",
    },
    {
      icon: <FaCalendarCheck size={40} />,
      number: "300+",
      title: "Events Conducted",
    },
  ];

  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our Impact
          </h2>

          <p className="mt-4 text-blue-100">
            Together we are transforming lives and building stronger communities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {stats.map((item, index) => (
            <div
              key={index}
              data-aos="flip-up"
              className="text-center bg-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-3 hover:scale-105 duration-300"
            >
              <div className="flex justify-center text-yellow-300">
                {item.icon}
              </div>

              <h3 className="text-5xl font-bold mt-5">
                {item.number}
              </h3>

              <p className="mt-3 text-lg">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Impact;