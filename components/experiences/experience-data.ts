export type ExperienceCategory =
  | "Healthcare"
  | "Travel"
  | "Education"
  | "Everyday Life"
  | "Work";

export type Experience = {
  id: string;
  category: ExperienceCategory;
  title: string;
  duration: number;
  description: string;
  languages: string[];
  image: string;
  imageAlt: string;
};

export const categories: Array<"All" | ExperienceCategory> = [
  "All",
  "Healthcare",
  "Travel",
  "Education",
  "Everyday Life",
  "Work",
];

export const experiences: Experience[] = [
  {
    id: "dentist",
    category: "Healthcare",
    title: "Your first dental visit",
    duration: 8,
    description:
      "Practice checking in, hearing clinic sounds, and asking for a break when you need one.",
    languages: ["English", "हिन्दी", "தமிழ்"],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bright, welcoming dental clinic prepared for a patient",
  },
  {
    id: "airport",
    category: "Travel",
    title: "Navigating an airport",
    duration: 12,
    description:
      "Walk through bag drop, security questions, and boarding announcements, with an optional gate-change practice.",
    languages: ["English", "हिन्दी", "தமிழ்", "Español"],
    image:
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Travelers waiting in a bright airport terminal",
  },
  {
    id: "college",
    category: "Education",
    title: "Your first day at college",
    duration: 7,
    description:
      "Find your lecture hall, introduce yourself to peers, and visit campus support.",
    languages: ["English", "हिन्दी", "বাংলা"],
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A leafy university campus building in soft daylight",
  },
  {
    id: "hospital",
    category: "Healthcare",
    title: "Visiting a hospital",
    duration: 10,
    description:
      "Rehearse registration desks, nurse intake questions, and calm room transitions.",
    languages: ["English", "हिन्दी", "मराठी"],
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A calm, light-filled healthcare waiting area",
  },
  {
    id: "restaurant",
    category: "Everyday Life",
    title: "Ordering at a restaurant",
    duration: 6,
    description:
      "Ask for a quieter table, choose a meal, and practise paying at your own pace.",
    languages: ["English", "Español", "தமிழ்"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A warm neighborhood restaurant dining room",
  },
  {
    id: "interview",
    category: "Work",
    title: "Attending a job interview",
    duration: 9,
    description:
      "Practise greeting your interviewer, pausing to think, and asking clarifying questions.",
    languages: ["English", "हिन्दी"],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A welcoming, bright office meeting space",
  },
];
