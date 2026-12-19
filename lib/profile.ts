export const profile = {
  title: "Ronan Antoque | Aspiring AI and Automation Engineer",
  intro: "I’m Ronan Antoque, an aspiring AI and automation engineer from Cebu. I build secure web and mobile apps.",
  university: "University of Cebu",
  degree: "BS in Information Technology",
  highSchool: "Consolatrix College of Toledo City",
  strand: "TVL strand",
  major: "ICT major",
  honors: "Top 3 honors",
  credential: {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    issued: "November 18, 2026",
    expires: "November 18, 2028",
    image: "/images/oracle-agentic-ai.png",
    href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=E8517926AD84F99C62B573BFC8D2548E9515D0CA20EC57F8ACFDFBD2E24E2353",
  },
  email: "ronanantoque0@gmail.com",
  resume: "/ronan-antoque-resume.pdf",
};

export const schoolLogos = {
  uc: { name: profile.university, src: "/images/university-of-cebu.jpg" },
  cctc: { name: profile.highSchool, src: "/images/cctc.jpg" },
};
export type School = keyof typeof schoolLogos;
