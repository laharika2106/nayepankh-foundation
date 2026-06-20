import {
  FaGraduationCap,
  FaHeartbeat,
  FaLaptopCode,
  FaLeaf,
  FaFemale,
  FaUtensils,
} from "react-icons/fa";

function Programs() {
  const programs = [
    {
      icon: <FaGraduationCap size={40} />,
      title: "Free Education",
      description:
        "Providing quality education, books, and learning resources to children.",
    },
    {
      icon: <FaHeartbeat size={40} />,
      title: "Health Camps",
      description:
        "Conducting free medical checkups and healthcare awareness programs.",
    },
    {
      icon: <FaLaptopCode size={40} />,
      title: "Digital Literacy",
      description:
        "Teaching computer skills and digital knowledge to students and youth.",
    },
    {
      icon: <FaLeaf size={40} />,
      title: "Environment",
      description:
        "Tree plantation drives and awareness campaigns for a greener future.",
    },
    {
      icon: <FaFemale size={40} />,
      title: "Women Empowerment",
      description:
        "Skill development and entrepreneurship opportunities for women.",
    },
    {
      icon: <FaUtensils size={40} />,
      title: "Food Distribution",
      description:
        "Providing nutritious meals and food support to families in need.",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Our Programs
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We work across multiple initiatives to create lasting change in
            education, healthcare, skill development, and community welfare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {programs.map((program, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-3 hover:scale-105 duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                {program.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {program.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {program.description}
              </p>

              <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800">
                Learn More →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Programs;