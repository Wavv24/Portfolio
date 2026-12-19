import { profile } from "./profile";
import { projects } from "./projects";

export type Answer = {
  text: string;
  link?: { label: string; href: string };
  suggestions?: string[];
  visual?: "badge" | number;
  comparison?: number[];
};

export type Topic = Answer & { examples: string[] };

const about = { label: "More about Ronan", href: "#about" };
const studies = { label: "See his education", href: "#education" };
const work = { label: "View selected work", href: "#work" };
const toolkit = { label: "Explore his toolkit", href: "#toolkit" };
const contact = { label: "Get in touch", href: "#contact" };
const degree = `Ronan is pursuing a ${profile.degree} at the ${profile.university}.`;
const school = `He attended ${profile.highSchool} (CCTC) for junior and senior high school. In senior high, he took the ${profile.strand} with an ${profile.major} and earned ${profile.honors}.`;
const badge = profile.credential;
const verification = { label: "Verify on Oracle", href: badge.href };
export const badgeQuestion = "Show me his Oracle badge";
export const tourQuestion = "Give me a 30-second tour";

export const starters = ["What has Ronan built?", "Where did he study?", "Why AI and automation?"];
export const unknown: Answer = {
  text: "I can only answer questions covered by Ronan’s portfolio. Try asking about his projects, education or interests.",
  suggestions: starters,
};

const projectExamples: Record<string, string[]> = {
  SecureVault: ["password manager", "password vault", "web encryption", "browser security", "independent project", "web crypto"],
  GarantiyAid: ["capstone", "capstone project", "team capstone", "mobile app", "assistance schedules", "QR pass", "React Native", "beneficiaries", "mobile development", "aid app"],
  CampusMart: ["campus marketplace", "student marketplace", "campus pickup", "stalls", "campus store", "student shopping"],
  NeuroCube: ["Kira", "Neuro Cube", "AI voice assistant", "ESP32", "embedded systems", "IoT", "smart lighting", "Team WaschMachine", "AI project"],
};

export const projectTopics: Topic[] = projects.map((project, index) => ({
  examples: [project.name, ...(projectExamples[project.name] ?? [])],
  text: `${project.name} is ${project.description[0].toLowerCase()}${project.description.slice(1)}`,
  link: { label: `View ${project.name}`, href: `#${project.name.toLowerCase()}` },
  visual: index,
  suggestions: ["What was his role?", "What tools did he use?", project.story ? "What did he learn?" : "Where’s the code?"],
}));

export const topics = {
  tour: {
    examples: [tourQuestion, "quick tour", "overview", "highlights", "quick rundown", "pitch", "summary", "why hire him"],
    text: "Ronan studies IT at the University of Cebu and is working toward a career in AI and automation. He built a password manager, helped design a mobile app for aid recipients and worked on Kira, the voice assistant inside NeuroCube. He’s also earned an Oracle certification in agentic AI.",
    link: work,
    suggestions: ["Compare his projects", badgeQuestion, "Is he open to internships?"],
  },
  badge: {
    examples: [badgeQuestion, badge.title, "Oracle", "badges", "certified", "certifications", "credential", "certificates", "agentic AI", "what AI qualification does he have"],
    text: `Ronan earned Oracle’s ${badge.title} certification on ${badge.issued}. It’s valid through ${badge.expires}.`,
    link: verification,
    visual: "badge",
    suggestions: ["What did he learn?", "When does it expire?", "How does Wavv work?"],
  },
  badgeSkills: {
    examples: ["what does the certification cover", "agent skills", "LangChain", "OpenAI Agents SDK", "Model Context Protocol", "MCP"],
    text: "The Oracle certification covers building AI agents with LangChain and the OpenAI Agents SDK. It also covers connecting agents to tools through the Model Context Protocol (MCP) and using Oracle’s cloud and database services.",
    link: verification,
    suggestions: ["When does it expire?", badgeQuestion, "Why AI and automation?"],
  },
  badgeDates: {
    examples: ["expiration", "credential dates", "validity", "when was the badge issued"],
    text: `Oracle issued the badge on ${badge.issued}. It’s valid through ${badge.expires}. You can check the current status on Oracle’s site.`,
    link: verification,
    suggestions: ["What did he learn?", badgeQuestion],
  },
  mascot: {
    examples: ["Why the name Wavv?", "why a chicken", "who is the mascot", "why the headphones"],
    text: "I’m Wavv, the surfing chicken in Ronan’s portfolio. My board is a nod to his love of the sea, and my headphones are for the reggae and Afrobeats he listens to.",
    link: { label: "See the surfing chicken", href: "#surf" },
    suggestions: ["What music does he like?", "How does Wavv work?", tourQuestion],
  },
  assistant: {
    examples: ["How does Wavv work?", "chatbot", "who are you", "who is Wavv", "what can you do", "how does the bot work", "how do you use Python"],
    text: "I’m Wavv, Ronan’s portfolio assistant. I use Python and a small AI model in your browser to match your questions to his portfolio. I can compare projects, explain his Oracle badge or point you to his résumé.",
    link: { label: "Explore the code", href: "https://github.com/NnaroTaruo/Portfolio/blob/main/public/chat/wavv.py" },
    suggestions: ["Why the name Wavv?", "Compare his projects", badgeQuestion],
  },
  intro: {
    examples: ["Who is Ronan?", "tell me about yourself", "introduce yourself", "what does he do", "bio", "background", "who are you", "his story", "developer", "about him", "name", "job", "profession", "full name"],
    text: "Ronan Antoque is a developer from Cebu, Philippines, and an aspiring AI and automation engineer. He builds secure web and mobile apps and is open to internships.",
    link: about,
    suggestions: [starters[0], badgeQuestion, starters[1]],
  },
  location: {
    examples: ["where is he from", "where does he live", "where does he reside", "where is he based", "hometown", "location", "city", "Cebu", "country", "Philippines"],
    text: "Ronan is based in Cebu, Philippines. He studies Information Technology at the University of Cebu.",
    link: about,
  },
  goals: {
    examples: [starters[2], "AI", "automation", "career goals", "dream job", "what does he aspire to be", "future plans", "artificial intelligence", "aspirations", "aspiring engineer", "automate tasks", "ambition"],
    text: "Ronan wants to become an AI and automation engineer. He’s exploring how to use AI in web and mobile apps to take repetitive tasks off people’s hands.",
    link: about,
    suggestions: [badgeQuestion, "What is he learning?", starters[0]],
  },
  projects: {
    examples: [starters[0], "work", "what has he built", "apps", "built", "build", "project", "projects", "experience", "what has he worked on", "software projects", "what has he made", "project list", "examples of his work"],
    text: "Ronan built SecureVault, a password manager. He also worked on GarantiyAid for aid recipients, CampusMart for campus shopping and NeuroCube, an ESP32 device powered by Kira, an AI voice assistant. Which one interests you?",
    link: work,
    suggestions: projects.map(project => project.name),
  },
  education: {
    examples: [starters[1], "education", "educational background", "academic background", "qualifications", "credentials", "studies", "school", "what schools did he attend", "where did he go to school", "educational history", "schooling"],
    text: `${degree} ${school}`,
    link: studies,
    suggestions: ["Which project was his capstone?", badgeQuestion],
  },
  college: {
    examples: ["university", "college", "degree", "course", "student", "what is he studying", "what program is he enrolled in", "BSIT", "university of cebu", "UC", "information technology", "currently studying", "what is his major in college", "go to university", "go to college"],
    text: `${degree} His degree is still in progress.`,
    link: studies,
    suggestions: ["What did he study in senior high?", "Which project was his capstone?"],
  },
  highSchool: {
    examples: ["junior high school", "senior high school", "highschool", "jhs", "shs", "CCTC", "ICT", "TVL", "strand", "Consolatrix", "Toledo", "honors", "top 3", "rank", "awards", "school achievements", "honours", "recognition", "high school", "what did he major in", "specialization"],
    text: school,
    link: studies,
    suggestions: ["What’s he studying now?", starters[0]],
  },
  skills: {
    examples: ["skills", "stack", "tech stack", "tools", "technologies", "languages", "programming", "what can he do", "what is he good at", "design", "toolkit", "coding languages", "frameworks", "PHP", "JavaScript", "MySQL", "Figma", "Python", "Tailwind CSS", "TypeScript", "what tools did he use"],
    text: "Ronan works with PHP, JavaScript, Python, Tailwind CSS and MySQL. He uses Figma and Framer for design and GitHub for code. His mobile work on GarantiyAid includes React Native, Expo and TypeScript.",
    link: toolkit,
    suggestions: ["What is he learning?", "Tell me about GarantiyAid"],
  },
  learning: {
    examples: ["what is he learning", "learning next", "learning goals", "new skills", "what is he exploring", "studying next"],
    text: "Ronan’s learning list includes C# and .NET, MongoDB, React, TypeScript and AI application development. He learns by building projects.",
    link: toolkit,
  },
  interests: {
    examples: ["interests", "hobbies", "outside work", "free time", "what does he enjoy", "what does he like", "music", "favorite music", "reggae", "Afrobeats", "nature", "fun", "passions", "outside coding", "ocean"],
    text: "Away from his laptop, Ronan enjoys nature and the sea. He listens to Afrobeats and reggae. You can play “Counterfeit Love” by Rebelution under the surfing chicken.",
    link: { label: "Explore the garden", href: "#garden" },
  },
  availability: {
    examples: ["internships", "intern", "is he available", "is he looking for work", "is he looking for a job", "hiring", "collaboration", "open to work", "open to internships", "hire", "work together", "opportunities", "availability", "recruiting", "ojt"],
    text: `Ronan is open to internships and collaborations. Tell him about the opportunity through the contact form or email ${profile.email}.`,
    link: contact,
  },
  contact: {
    examples: ["contact", "reach him", "get in touch", "email", "Gmail", "email address", "message", "social media", "LinkedIn", "Facebook", "connect", "where can I find him"],
    text: `You can email Ronan at ${profile.email} or send him a message through the contact form. His GitHub, LinkedIn and Facebook links are there too.`,
    link: contact,
  },
  code: {
    examples: ["GitHub", "source code", "repositories", "repo", "github username", "where is the code"],
    text: "Ronan shares his code on GitHub as NnaroTaruo. You can find source links for SecureVault, GarantiyAid and CampusMart in Selected work.",
    link: { label: "Visit GitHub", href: "https://github.com/NnaroTaruo" },
  },
  resume: {
    examples: ["résumé", "CV", "download", "curriculum vitae", "resume pdf"],
    text: "Here’s Ronan’s résumé. You can download the PDF directly from this portfolio.",
    link: { label: "Download résumé", href: profile.resume },
  },
  portfolio: {
    examples: ["portfolio website", "how was this site built", "what powers this website", "portfolio stack", "Next.js", "Vercel", "this site", "neural garden", "Three.js"],
    text: "Ronan built this site with Next.js, React, TypeScript and CSS. Three.js powers the neural garden. I run in your browser using Python and WebAssembly. Vercel hosts the site.",
    link: { label: "Explore the tech stack", href: "#tech-stack" },
  },
} satisfies Record<string, Topic>;
