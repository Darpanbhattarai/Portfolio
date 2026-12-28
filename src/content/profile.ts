export const about = {
  heading: "I started with how software works. Now I study how it learns.",
  paragraphs: [
    "My Bachelor of Information Technology taught me to build systems people can rely on. It also left me with a bigger question: what happens when software can recognise patterns, make predictions and take on some of the work itself? That question led me to a Master of Artificial Intelligence at Charles Darwin University.",
    "I like working where technology meets something practical, such as a small business inbox, a property search or a tomato leaf. My upcoming internship at Endurance Power brings that focus to solar energy analytics and predictive modelling.",
    "Outside my studies I explore business ideas around AI and automation. It keeps me asking the questions a model can't answer: who needs this, what would it replace, and would they trust it?",
  ],
  principles: [
    { title: "Start with the problem", text: "The technology comes second. If a simpler tool does the job, that is the right tool." },
    { title: "Be honest about what works", text: "A concept is a concept and a result is a result. I label my own work the same way." },
    { title: "Bring people along", text: "Good systems are explained, not just shipped. If people can't follow it, it isn't finished." },
  ],
  ambition:
    "I want to build AI that earns its place in everyday work: in energy, in small business and in the services people rely on.",
};

export type Skill = { name: string; plain: string };

/** Only keep skills here that you would be happy to be asked about in an interview. */
export const expertise: { id: string; name: string; summary: string; skills: Skill[] }[] = [
  {
    id: "ai",
    name: "Artificial intelligence",
    summary: "Models that recognise, predict and assist.",
    skills: [
      { name: "Machine Learning", plain: "Finding patterns in past data and using them to predict what comes next." },
      { name: "Deep Learning", plain: "Layered neural networks for problems too messy to write rules for, like images and language." },
      { name: "Computer Vision", plain: "Teaching software to make sense of photos and video, such as spotting disease on a leaf." },
      { name: "Generative AI", plain: "Models that draft text, images or code for a person to review and refine." },
      { name: "Large Language Models", plain: "The technology behind modern assistants, put to work on a specific task and its data." },
      { name: "AI Agents", plain: "Assistants that can take steps, use tools and hand over to a person when they should." },
    ],
  },
  {
    id: "software",
    name: "Software development",
    summary: "The product around the model.",
    skills: [
      { name: "Python", plain: "The main language for data work, machine learning and back-end scripts." },
      { name: "JavaScript", plain: "The language that makes websites and web apps interactive." },
      { name: "React", plain: "A library for building interfaces from reusable parts." },
      { name: "Next.js", plain: "A React framework for fast, search-friendly sites. This site is built with it." },
      { name: "HTML and CSS", plain: "The structure and styling under every page, done accessibly." },
      { name: "API Integration", plain: "Connecting separate systems so information moves between them without retyping." },
    ],
  },
  {
    id: "data",
    name: "Data and automation",
    summary: "Getting the right information to the right place.",
    skills: [
      { name: "Pandas and NumPy", plain: "Python tools for cleaning, reshaping and calculating with large tables of data." },
      { name: "Data Analytics", plain: "Turning raw records into answers a team can act on." },
      { name: "Data Visualisation", plain: "Charts that make the point clear without a paragraph of explanation." },
      { name: "n8n", plain: "A visual tool for automating workflows across the apps a business already uses." },
      { name: "Supabase", plain: "A hosted database with sign-in and storage, useful for getting products running quickly." },
      { name: "SQL", plain: "The standard language for asking questions of a database." },
    ],
  },
];

export type JourneyEntry = {
  kind: "Education" | "Internship" | "Projects" | "Entrepreneurship";
  state: "Completed" | "Current" | "Upcoming";
  title: string;
  place?: string;
  /** Optional, e.g. "2022 to 2025". Shown only when set. */
  dates?: string;
  text: string;
};

export const journey: JourneyEntry[] = [
  {
    kind: "Education",
    state: "Completed",
    title: "Bachelor of Information Technology",
    text: "Foundations in programming, databases and how software systems fit together.",
  },
  {
    kind: "Projects",
    state: "Completed",
    title: "Putting it into practice",
    text: "Projects from a financial services website to computer vision for plant health.",
  },
  {
    kind: "Education",
    state: "Current",
    title: "Master of Artificial Intelligence",
    place: "Charles Darwin University",
    text: "Postgraduate study in machine learning and intelligent systems.",
  },
  {
    kind: "Entrepreneurship",
    state: "Current",
    title: "Developing business concepts",
    place: "Makio and Rentume",
    text: "Exploring how AI could take repetitive work off small businesses and simplify real estate.",
  },
  {
    kind: "Internship",
    state: "Upcoming",
    title: "Intern, solar energy analytics",
    place: "Endurance Power",
    text: "An incoming role focused on solar energy analytics and predictive modelling.",
  },
];

export const collaboration = [
  "Graduate and internship roles in AI, data or software",
  "AI and automation projects for small businesses",
  "Partnerships on early-stage product ideas",
];
