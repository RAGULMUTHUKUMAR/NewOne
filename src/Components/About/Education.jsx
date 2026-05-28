import React from "react";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "UNDERGRADUATE B.E - ECE",
      institution: "University College Of Engineering Tindivanam",
      details: "Graduated in 2023 with an Aggregate CGPA of 7.56",
      year: "2019 - 2023",
      icon: "🎓",
    },
    {
      id: 2,
      degree: "HSC",
      institution: "Raja Vignesh Hr. Sec. School, Melamathur",
      details: "Completed HSC (Biology math group) with 63.16%",
      year: "2018 - 2019",
      icon: "📚",
    },
    {
      id: 3,
      degree: "SSLC",
      institution: "ST. Philominal Hr. Sec. School, Kulumur",
      details: "Completed SSLC with 83.6%",
      year: "2016 - 2017",
      icon: "🏫",
    },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F3EB] overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#f97316]/10"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#f97316]">
          <span className="relative inline-block">Education</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-0.5 bg-[#241F21]/20 transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {educationData.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-center justify-center w-full group`}
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={`${index * 100}`}
              >
                {/* Timeline dot (visible on md+) */}
                <div className="hidden md:flex absolute left-1/2 w-4 h-4 bg-[#f97316] rounded-full z-10 transform -translate-x-1/2 -translate-y-3 border-2 border-[#F5F3EB] shadow" />

                {/* Content card */}
                <div
                  className={`w-full md:w-5/12 p-6 rounded-xl backdrop-blur-sm bg-[#F5F3EB]/80 border border-[#241F21]/10 shadow transition-all duration-300 hover:shadow-md hover:bg-[#F5F3EB] ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-12"
                      : "md:ml-auto md:pl-12"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#241F21] flex items-center justify-center text-2xl text-[#F5F3EB] shadow">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#241F21] mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-[#241F21]/80 mb-2 font-medium">
                        {item.institution}
                      </p>
                      <p className="text-[#241F21]/70 text-sm mb-3">
                        {item.details}
                      </p>
                      <span className="inline-block px-3 py-1 text-xs font-semibold bg-[#f97316] text-[#F5F3EB] rounded-full">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS for floating animation */}
      <style>{`
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(10px, 10px) rotate(5deg);
          }
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Education;
