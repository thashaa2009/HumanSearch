export type Person = {
  id: number;
  name: string;
  role: string;
  location: string;
  rating: number;
  reviews: number;
  projects: number;
  price: string;
  availability: string;
  response: string;
  description: string;
  skills: string[];
  initials: string;
  verified: boolean;
  online: boolean;
  match: number;
  about: string;
  experience: { title: string; company: string; years: string }[];
};

export const people: Person[] = [
  {
    id: 1,
    name: "Riya Sharma",
    role: "Brand Designer & Visual Identity",
    location: "Bengaluru, Karnataka",
    rating: 4.8,
    reviews: 124,
    projects: 219,
    price: "₹3,000/day",
    availability: "Available this week",
    response: "Usually replies in 2 hrs",
    description: "Creates premium visual identities, logos and brand systems for modern businesses and creators.",
    skills: ["Brand Identity", "Logo Design", "Figma"],
    initials: "RS",
    verified: true,
    online: true,
    match: 96,
    about: "Riya helps businesses turn ideas into clear, memorable visual identities. Her work covers brand strategy, identity systems, logos and digital design.",
    experience: [
      { title: "Senior Brand Designer", company: "Independent", years: "2023 — Present" },
      { title: "Visual Designer", company: "Creative Studio", years: "2020 — 2023" }
    ]
  },
  {
    id: 2,
    name: "Aarav Menon",
    role: "Video Editor & Visual Storyteller",
    location: "Kochi, Kerala",
    rating: 4.9,
    reviews: 87,
    projects: 142,
    price: "₹2,500/day",
    availability: "Available tomorrow",
    response: "Usually replies in 24 min",
    description: "Cinematic editor specialising in short-form stories, celebrations, travel films and brand content.",
    skills: ["Video Editing", "Premiere Pro", "After Effects"],
    initials: "AM",
    verified: true,
    online: true,
    match: 94,
    about: "Aarav specialises in editing footage into polished stories that feel cinematic without losing the personality of the original material.",
    experience: [
      { title: "Senior Video Editor", company: "Independent", years: "2023 — Present" },
      { title: "Video Editor", company: "Creative Studio", years: "2021 — 2023" }
    ]
  },
  {
    id: 3,
    name: "Dev Patel",
    role: "Python Developer & Automation Specialist",
    location: "Pune, Maharashtra",
    rating: 5.0,
    reviews: 63,
    projects: 96,
    price: "₹1,500/day",
    availability: "Available today",
    response: "Usually replies in 8 min",
    description: "Builds Python applications, automations, data tools and practical internal systems for teams.",
    skills: ["Python", "Automation", "Data"],
    initials: "DP",
    verified: true,
    online: true,
    match: 93,
    about: "Dev builds practical software that removes repetitive work. He focuses on Python automation, internal tools, data workflows and lightweight web applications.",
    experience: [
      { title: "Automation Specialist", company: "Independent", years: "2022 — Present" },
      { title: "Python Developer", company: "Technology Team", years: "2020 — 2022" }
    ]
  },
  {
    id: 4,
    name: "Ananya Rao",
    role: "UX Designer & Product Researcher",
    location: "Hyderabad, Telangana",
    rating: 4.9,
    reviews: 91,
    projects: 128,
    price: "₹2,800/day",
    availability: "Available this week",
    response: "Usually replies in 1 hr",
    description: "Designs intuitive digital experiences through research, wireframing and thoughtful product design.",
    skills: ["UX Design", "Figma", "Research"],
    initials: "AR",
    verified: true,
    online: true,
    match: 91,
    about: "Ananya combines user research with interface design to make products easier to understand, navigate and use.",
    experience: [
      { title: "UX Designer", company: "Independent", years: "2023 — Present" },
      { title: "Product Designer", company: "Product Studio", years: "2020 — 2023" }
    ]
  },
  {
    id: 5,
    name: "Karan Singh",
    role: "Full Stack Developer",
    location: "Delhi, India",
    rating: 4.8,
    reviews: 76,
    projects: 115,
    price: "₹2,200/day",
    availability: "Available tomorrow",
    response: "Usually replies in 45 min",
    description: "Builds reliable web applications from frontend interfaces to scalable backend systems.",
    skills: ["React", "Next.js", "Node.js"],
    initials: "KS",
    verified: true,
    online: true,
    match: 89,
    about: "Karan builds full-stack products with a focus on clean interfaces, dependable APIs and maintainable application architecture.",
    experience: [
      { title: "Full Stack Developer", company: "Independent", years: "2022 — Present" },
      { title: "Software Developer", company: "Technology Company", years: "2019 — 2022" }
    ]
  },
  {
    id: 6,
    name: "Meera Nair",
    role: "Content Strategist & Copywriter",
    location: "Chennai, Tamil Nadu",
    rating: 4.9,
    reviews: 104,
    projects: 174,
    price: "₹1,800/day",
    availability: "Available today",
    response: "Usually replies in 35 min",
    description: "Creates clear, engaging content strategies and copy for brands, products and growing businesses.",
    skills: ["Copywriting", "Content", "Strategy"],
    initials: "MN",
    verified: true,
    online: true,
    match: 88,
    about: "Meera creates content systems that give brands a consistent voice across websites, campaigns, social media and product experiences.",
    experience: [
      { title: "Content Strategist", company: "Independent", years: "2022 — Present" },
      { title: "Copywriter", company: "Creative Agency", years: "2019 — 2022" }
    ]
  },
  {
    id: 7,
    name: "Arjun Kapoor",
    role: "Motion Graphics Designer",
    location: "Mumbai, Maharashtra",
    rating: 4.8,
    reviews: 58,
    projects: 83,
    price: "₹2,400/day",
    availability: "Available this week",
    response: "Usually replies in 2 hrs",
    description: "Creates energetic motion graphics, title sequences and visual animations for digital campaigns.",
    skills: ["Motion Graphics", "After Effects", "Animation"],
    initials: "AK",
    verified: true,
    online: false,
    match: 86,
    about: "Arjun creates motion systems, animated titles and campaign visuals designed to make digital content more memorable.",
    experience: [
      { title: "Motion Designer", company: "Independent", years: "2023 — Present" },
      { title: "Motion Graphics Artist", company: "Production Studio", years: "2020 — 2023" }
    ]
  },
  {
    id: 8,
    name: "Sneha Iyer",
    role: "Data Analyst & Visualization Expert",
    location: "Bengaluru, Karnataka",
    rating: 4.9,
    reviews: 69,
    projects: 101,
    price: "₹1,900/day",
    availability: "Available tomorrow",
    response: "Usually replies in 1 hr",
    description: "Turns complex datasets into useful insights, dashboards and clear business visualizations.",
    skills: ["Python", "Power BI", "Analytics"],
    initials: "SI",
    verified: true,
    online: true,
    match: 84,
    about: "Sneha helps teams turn raw data into dashboards and decisions through analysis, reporting and clear visual storytelling.",
    experience: [
      { title: "Data Analyst", company: "Independent", years: "2023 — Present" },
      { title: "Business Analyst", company: "Analytics Team", years: "2021 — 2023" }
    ]
  }
];

export function getPerson(id: string | number) {
  return people.find((person) => person.id === Number(id));
}

export const locations = [
  "All locations", "Bengaluru, Karnataka", "Kochi, Kerala", "Pune, Maharashtra",
  "Hyderabad, Telangana", "Delhi, India", "Chennai, Tamil Nadu", "Mumbai, Maharashtra"
];

export const skills = [
  "All skills", "Design", "Development", "Video Editing", "Python", "Content", "Data", "Animation"
];