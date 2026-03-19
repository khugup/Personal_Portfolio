import { motion } from "framer-motion";
import { useContext } from "react";
import { ThemeContext } from "../App";
import { MapPin, Briefcase, Calendar } from "lucide-react";

function Experience() {
  const { theme } = useContext(ThemeContext);

  const experiences = [
    {
      title: "Java Developer Intern",
      company: "Sopra Steria",
      period: "Sep 2025 – Nov 2025",
      location: "Noida, India",
      type: "Remote",
      description: [
        "Built a full-stack traffic monitoring and congestion detection system with real-time dashboards and CRUD operations.",
        "Implemented schedulers for traffic data simulation and congestion analysis.",
        "Optimized database queries and REST APIs to ensure scalable and low-latency data processing.",
      ],
    },
    {
      title: "Software Trainee",
      company: "Biotrips LLP",
      period: "May 2023 – July 2023",
      location: "Remote",
      type: "Internship",
      description: [
        "Developed mini projects integrating Python backend logic with HTML front-end interfaces.",
        "Designed backend APIs using Flask and integrated MySQL for secure data storage.",
        "Implemented form handling and backend processing using Flask.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-6 relative overflow-hidden bg-transparent"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className={`absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-10 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ✅ HEADER (FIXED) */}
        <div className="text-center mb-20">
          <h2
            className={`text-5xl md:text-6xl font-bold ${
              theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
            }`}
          >
            Experience
          </h2>

          <div
            className={`h-1 w-24 mx-auto mt-4 rounded ${
              theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
            }`}
          />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div
            className={`absolute left-0 md:left-12 top-0 w-0.5 h-full ${
              theme === "dark"
                ? "bg-[#b8f2e6]/30"
                : "bg-[#aed9e0]/40"
            }`}
          />

          {/* Experiences */}
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-12 md:pl-32 pb-16">
              {/* Dot */}
              <div
                className={`absolute left-0 md:left-12 top-2 -translate-x-1/2 w-5 h-5 rounded-full border-4 ${
                  theme === "dark"
                    ? "bg-[#b8f2e6] border-[#1c1c1c]"
                    : "bg-[#aed9e0] border-[#fafafa]"
                }`}
              />

              {/* Content */}
              <div>
                <h3
                  className={`text-3xl md:text-4xl font-bold mb-2 ${
                    theme === "dark"
                      ? "text-[#b8f2e6]"
                      : "text-[#5e6472]"
                  }`}
                >
                  {exp.title}
                </h3>

                <p
                  className={`text-xl md:text-2xl font-semibold mb-4 ${
                    theme === "dark"
                      ? "text-[#aed9e0]"
                      : "text-[#5e6472]"
                  }`}
                >
                  {exp.company}
                </p>

                {/* ✅ META (FIXED + STYLED BADGES) */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm">
                  
                  <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                      theme === "dark"
                        ? "bg-[#b8f2e6]/10 text-[#b8f2e6]"
                        : "bg-[#aed9e0]/20 text-[#5e6472]"
                    }`}
                  >
                    <Calendar size={16} />
                    {exp.period}
                  </div>

                  <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                      theme === "dark"
                        ? "bg-[#b8f2e6]/10 text-[#b8f2e6]"
                        : "bg-[#aed9e0]/20 text-[#5e6472]"
                    }`}
                  >
                    <MapPin size={16} />
                    {exp.location}
                  </div>

                  <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                      theme === "dark"
                        ? "bg-[#b8f2e6]/10 text-[#b8f2e6]"
                        : "bg-[#aed9e0]/20 text-[#5e6472]"
                    }`}
                  >
                    <Briefcase size={16} />
                    {exp.type}
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-3">
                  {exp.description?.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <div
                        className={`mt-2 w-1.5 h-1.5 rounded-full ${
                          theme === "dark"
                            ? "bg-[#b8f2e6]"
                            : "bg-[#aed9e0]"
                        }`}
                      />
                      <span
                        className={`text-base md:text-lg ${
                          theme === "dark"
                            ? "text-[#aed9e0]"
                            : "text-[#5e6472]"
                        }`}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;