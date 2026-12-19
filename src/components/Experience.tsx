// import React, { useEffect, useRef } from "react";
// import { Calendar, MapPin } from "lucide-react";

// const experiences = [
//   {
//     role: "Software Engineer",
//     company: "Radicalloop Technolab LLP.",
//     location: "Ahmedabad, Gujarat",
//     period: "Jun 2025 - Aug 2025",
//     description: [
//       "Developed and maintained backend services using Node.js and NestJS, delivering scalable and high-performance APIs across diverse applications.",
//       "Designed and optimized PostgreSQL database schemas and queries to ensure efficient data management and system reliability.",
//       "Contributed to a CRM project, implementing core modules and backend logic to streamline business operations and improve overall efficiency.",
//     ],
//   },
//   {
//     role: "Jr. Web Developer",
//     company: "Zignuts Technolab Pvt. Ltd.",
//     location: "Gandhinagar, Gujarat",
//     period: "August 2023 - January 2025",
//     description: [
//       "Demonstrated proficiency in designing and implementing APIs for a range of applications, including digital registration systems for bicycles, automotive marketplaces, hospitality solutions and shipping management system.",
//       "Skilled in utilizing Node.js alongside frameworks like Strapi and NestJs to develop robust backend solutions, and adept at integrating third party APIs to enhance functionality and user experience.",
//       "Proven ability to collaborate effectively within cross-functional teams to deliver high-quality solutions that meet client needs and exceed expectations.",
//     ],
//   },
//   {
//     role: "Trainee Web Developer",
//     company: "Zignuts Technolab Pvt. Ltd.",
//     location: "Gandhinagar, Gujarat",
//     period: "January 2023 - July 2023",
//     description: [
//       "Received mentorship and guidance from experienced developers to improve coding practices and skills.",
//       "During this training period, I gathered various skills, including NodeJs, ExpressJs, MySQL, NestJs.",
//     ],
//   },
// ];

// const Experience: React.FC = () => {
//   const experienceRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("opacity-100", "translate-y-0");
//           observer.unobserve(entry.target);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (experienceRef.current) {
//       observer.observe(experienceRef.current);
//     }

//     return () => {
//       if (experienceRef.current) {
//         observer.unobserve(experienceRef.current);
//       }
//     };
//   }, []);

//   return (
//     <section id="experience" className="py-20 px-4 bg-slate-50">
//       <div
//         ref={experienceRef}
//         className="container mx-auto max-w-6xl transition-all duration-1000 ease-out opacity-0 translate-y-8"
//       >
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
//             Work Experience
//           </h2>
//           <div className="w-20 h-1 bg-slate-800 mx-auto"></div>
//         </div>

//         <div className="space-y-12">
//           {experiences.map((exp, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow-md p-6 md:p-8 relative overflow-hidden"
//             >
//               <div className="absolute top-0 left-0 h-full w-1 bg-slate-800"></div>

//               <div className="md:flex justify-between items-start gap-6">
//                 <div className="mb-6 md:mb-0 md:w-2/3">
//                   <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">
//                     {exp.role}
//                   </h3>
//                   <p className="text-lg text-slate-700 font-medium mb-3">
//                     {exp.company}
//                   </p>

//                   <div className="flex flex-wrap gap-4 mb-6 text-slate-600 text-sm">
//                     <div className="flex items-center gap-1">
//                       <Calendar size={16} />
//                       <span>{exp.period}</span>
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <MapPin size={16} />
//                       <span>{exp.location}</span>
//                     </div>
//                   </div>

//                   <ul className="list-disc pl-5 space-y-2 text-slate-700">
//                     {exp.description.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div className="md:w-1/3 bg-slate-50 p-5 rounded-lg">
//                   <h4 className="font-medium text-slate-800 mb-3">
//                     Key Responsibilities:
//                   </h4>
//                   <ul className="list-disc pl-5 space-y-2 text-slate-600">
//                     <li>API Development</li>
//                     <li>Backend Architecture</li>
//                     <li>Database Design</li>
//                     <li>Third-party Integrations</li>
//                     <li>Code Reviews</li>
//                     <li>Documentation</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;
import React from "react";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Innvonix Tech Solution Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    period: "SEP 2025 - Present",
    description: [
      "Developed and maintained RESTful backend APIs using Node.js and Express.js, supporting scalable and high-performance web applications.",
      "Implemented core backend business logic for healthcare, agritech, and food delivery applications, improving workflow efficiency, data processing, and system reliability",
      "Designed, optimized, and managed SQL databases (MySQL and PostgreSQL) using Sequelize and TypeORM, including schema design, indexing, migrations, and query optimization, to improve data integrity and application performance.",
      "Built modular backend services using NestJS and Strapi, implemented role-based access control, background job processing, and integrated third-party services and webhooks such as Twilio and GoHighLevel.",
      "Collaborated with cross-functional teams, including React Web Frontend and React Native developers, to design and integrate Node.js/Express.js backend APIs with client-side applications",
    ],
    responsibilities: [
      "API Development",
      "Backend Architecture",
      "Database Design",
      "Third-party Integrations",
      "Code Reviews",
      "Documentation",
    ],
  },
  {
    role: "Software Engineer",
    company: "Radicalloop Technolab LLP.",
    location: "Ahmedabad, Gujarat",
    period: "Jun 2025 - Aug 2025",
    description: [
      "Developed and maintained backend services using Node.js and NestJS, delivering scalable and high-performance APIs across diverse applications.",
      "Designed and optimized PostgreSQL database schemas and queries to ensure efficient data management and system reliability.",
      "Contributed to a CRM project, implementing core modules and backend logic to streamline business operations and improve overall efficiency.",
    ],
    responsibilities: [
      "API Development",
      "Backend Architecture",
      "Database Design",
      "Code Reviews",
      "Documentation",
    ],
  },
  {
    role: "Jr. Web Developer",
    company: "Zignuts Technolab Pvt. Ltd.",
    location: "Gandhinagar, Gujarat",
    period: "August 2023 - January 2025",
    description: [
      "Demonstrated proficiency in designing and implementing APIs for a range of applications, including digital registration systems for bicycles, automotive marketplaces, hospitality solutions and shipping management system.",
      "Skilled in utilizing Node.js alongside frameworks like Strapi and NestJs to develop robust backend solutions, and adept at integrating third party APIs to enhance functionality and user experience.",
      "Proven ability to collaborate effectively within cross-functional teams to deliver high-quality solutions that meet client needs and exceed expectations.",
    ],
    responsibilities: [
      "API Development",
      "Backend Architecture",
      "Database Design",
      "Third-party Integrations",
      "Code Reviews",
      "Documentation",
    ],
  },
  {
    role: "Trainee Web Developer",
    company: "Zignuts Technolab Pvt. Ltd.",
    location: "Gandhinagar, Gujarat",
    period: "January 2023 - July 2023",
    description: [
      "Received mentorship and guidance from experienced developers to improve coding practices and skills.",
      "During this training period, I gathered various skills, including NodeJs, ExpressJs, MySQL, NestJs.",
    ],
    responsibilities: [
      "Learning & Training",
      "Basic API Development",
      "API Development",
      "Database Design",
      "Code Reviews",
      "Documentation",
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 px-4 bg-surface relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-textMain mb-4 flex items-center justify-center gap-3">
            <span className="text-primary bg-primary/10 p-2 rounded-lg">
              <Briefcase size={32} />
            </span>
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent hidden md:block"></div>

          {experiences.map((exp, index) => (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              key={index}
              className="glass-card relative md:ml-16 overflow-visible"
            >
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute -left-16 top-8 w-8 h-8 rounded-full bg-surface border-4 border-primary shadow-[0_0_15px_rgba(59,130,246,0.6)] items-center justify-center z-20">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              <div className="p-6 md:p-8 flex flex-col lg:flex-row justify-between items-start gap-8 z-10 relative">
                {/* Left Section */}
                <div className="w-full lg:w-2/3">
                  <h3 className="text-2xl md:text-3xl font-bold text-textMain mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-xl text-primary font-medium mb-4">
                    {exp.company}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6 text-textMuted font-medium">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-surfaceLight border border-primary/10 rounded-full shadow-inner">
                      <Calendar size={16} className="text-secondary" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-surfaceLight border border-primary/10 rounded-full shadow-inner">
                      <MapPin size={16} className="text-secondary" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 text-textMuted leading-relaxed text-lg">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 opacity-70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Section - Responsibilities */}
                <div className="w-full lg:w-1/3 bg-surfaceLight/50 border border-primary/10 p-6 rounded-2xl shadow-inner">
                  <h4 className="font-semibold text-textMain mb-4 text-lg border-b border-primary/10 pb-2">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3 text-textMuted font-medium">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-secondary opacity-70">▹</span>{" "}
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
