import { FaBookOpen, FaHeartbeat, FaUsers } from "react-icons/fa";

function Mission() {
  const missions = [
    {
      icon: <FaBookOpen size={40} />,
      title: "Education",
      text: "Providing quality education and learning opportunities for children.",
    },
    {
      icon: <FaHeartbeat size={40} />,
      title: "Healthcare",
      text: "Organizing health camps and promoting community well-being.",
    },
    {
      icon: <FaUsers size={40} />,
      title: "Empowerment",
      text: "Supporting women and youth with skill development programs.",
    },
  ];

  return (
    <section id="mission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Our Mission
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Together, we build stronger communities through education,
            healthcare, and empowerment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {missions.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 hover:scale-105 duration-300 text-center"
            >
              <div className="text-blue-600 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Mission;