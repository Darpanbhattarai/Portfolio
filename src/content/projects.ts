export type ProjectStatus = "Completed" | "Ongoing" | "Business concept";

export type Project = {
  slug: string;
  title: string;
  /** Second half of the name, shown smaller. */
  descriptor?: string;
  status: ProjectStatus;
  summary: string;
  overview: string;
  problem: string;
  /** Heading changes with status: "Solution" when built, "Proposed solution" when not. */
  solution: string[];
  technologies: string[];
  outcomes: string;
  lessons: string;
  screenshots: { src: string; alt: string; width: number; height: number; caption?: string }[];
  github?: string;
  live?: string;
  cover: "workflow" | "parcels" | "growth" | "conversation" | "leaf";
  coverNote: string;
  /** Private reminders. Visible in development only, never on the live site. */
  todo: string[];
};

export const statusMeaning: Record<ProjectStatus, string> = {
  Completed: "Built and finished",
  Ongoing: "In progress",
  "Business concept": "An idea being explored, not a product yet",
};

export const projects: Project[] = [
  {
    slug: "makio",
    title: "Makio",
    descriptor: "AI and business automation",
    status: "Business concept",
    summary: "A concept for taking repetitive admin off small teams, with a person still approving what matters.",
    overview:
      "Makio is a business concept for helping smaller organisations automate everyday work using AI and the tools they already have.",
    problem:
      "In a small business, the same person often answers enquiries, copies details between apps, sends quotes and chases replies. Each task is short. Together they take time away from the work customers pay for, and many automation tools assume there is a technical team to set them up.",
    solution: [
      "Map one repetitive process at a time and automate that first, instead of replacing every system.",
      "Use AI for the parts that need reading or drafting, and plain rules for everything else.",
      "Keep a person in the loop for anything sent to a customer or involving money.",
    ],
    technologies: ["n8n", "Large language models", "API integration", "Supabase"],
    outcomes: "Makio is a concept. It has no customers or results to claim.",
    lessons: "To be written once the idea has been tested with real businesses.",
    screenshots: [],
    cover: "workflow",
    coverNote: "Concept illustration of an automated enquiry, with a human approval step.",
    todo: ["Confirm the proposed technologies", "Add a prototype link if one exists"],
  },
  {
    slug: "rentume",
    title: "Rentume",
    descriptor: "AI-powered real estate platform",
    status: "Business concept",
    summary: "A concept for a property platform that starts with what a person needs, not a wall of filters.",
    overview:
      "Rentume is a business concept for a real estate platform that uses AI to make finding and managing property simpler.",
    problem:
      "Property search asks people to translate their lives into filters: bedrooms, price, suburb. The things that decide whether a place suits them, such as the commute, the light or room for a parent to stay, rarely have a checkbox. On the other side, agents sort through enquiries that were never a good match.",
    solution: [
      "Let people describe what they need in their own words and turn that into a structured search.",
      "Explain why each property was suggested, so the match can be questioned and corrected.",
      "Design for fairness and privacy from the start, because housing decisions affect people's lives.",
    ],
    technologies: ["Next.js", "Large language models", "Supabase", "SQL"],
    outcomes: "Rentume is a concept. There is no public product or user data yet.",
    lessons: "To be written once the idea has been tested with renters and agents.",
    screenshots: [],
    cover: "parcels",
    coverNote: "Concept illustration of a street plan with matched properties. Not a real location.",
    todo: ["Confirm the proposed technologies", "Check that this description matches your vision for Rentume"],
  },
  {
    slug: "capital-glow",
    title: "Capital Glow",
    descriptor: "Financial services website",
    status: "Completed",
    summary: "A website presenting financial services clearly, for people deciding who to trust with their money.",
    overview: "Capital Glow is a website for a financial services business.",
    problem:
      "Financial services can be hard to compare and easy to distrust. Visitors want to know what is offered, whether it applies to them and how to speak to someone, often before they are ready to share personal details.",
    solution: [
      "Present the services in plain language with a clear path from question to contact.",
      "Keep the design calm and consistent, so the business feels dependable.",
      "Make it work well on a phone.",
    ],
    technologies: ["HTML and CSS", "JavaScript", "Responsive design"],
    outcomes: "The website is complete. No performance figures are published here.",
    lessons: "A written reflection will be added here.",
    screenshots: [],
    cover: "growth",
    coverNote: "Illustration of steady compound growth. Not client data.",
    todo: ["Confirm the technologies and the description of what you built", "Add the live link and screenshots", "Write what you learned"],
  },
  {
    slug: "customer-service-agents",
    title: "AI-Powered Customer Service Agents",
    status: "Ongoing",
    summary: "Agents that answer routine questions and know when to pass the conversation to a person.",
    overview:
      "This project explores AI agents for customer service: assistants that respond using a business's own information, complete simple tasks and hand over when a person is needed.",
    problem:
      "Customers ask many of the same questions, often outside business hours. Basic chatbots frustrate them by guessing or going in circles. A useful agent has to be accurate, and it has to recognise when it isn't the right one to help.",
    solution: [
      "Ground answers in approved business information, not the model's general knowledge.",
      "Give the agent a small set of permitted actions, with limits on each.",
      "Hand over to a person with the full conversation, so the customer never has to start again.",
    ],
    technologies: ["Large language models", "AI agents", "n8n", "API integration"],
    outcomes: "This work is in progress. Results will be added once they have been measured.",
    lessons: "To be written when the first version is complete.",
    screenshots: [],
    cover: "conversation",
    coverNote: "Illustrative conversation. Not a real customer.",
    todo: ["Confirm the technologies listed", "Add a demo link or recording when ready"],
  },
  {
    slug: "tomato-disease-detection",
    title: "Tomato Plant Disease Detection",
    status: "Completed",
    summary: "Computer vision that looks for signs of disease in photos of tomato leaves.",
    overview:
      "This project applies computer vision to plant health, using images of tomato leaves to identify signs of disease.",
    problem:
      "Several tomato diseases begin as similar small spots or yellowing. By the time the difference is obvious to an untrained eye, the problem may have spread. Expert advice isn't always close by, but a phone camera usually is.",
    solution: [
      "Treat a leaf photo as an image recognition problem.",
      "Use deep learning to separate healthy leaves from those showing signs of disease.",
      "Treat the prediction as a prompt to look closer, not a final diagnosis.",
    ],
    technologies: ["Python", "Deep learning", "Computer vision"],
    outcomes: "The project is complete. Accuracy figures will only appear here alongside how they were measured.",
    lessons: "A written reflection will be added here.",
    screenshots: [],
    cover: "leaf",
    coverNote: "Drawn illustration. Not model output.",
    todo: ["Add the dataset, model and measured results", "Add the GitHub link and screenshots", "Write what you learned"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
