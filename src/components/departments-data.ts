export type DepartmentPerson = {
  name: string;
  photo?: string;
};

export type Department = {
  name: string;
  lead: DepartmentPerson;
  members: DepartmentPerson[];
  responsibilities: string[];
};

// Add each person's uploaded photo URL to their optional photo field.
export const departments: Department[] = [
  {
    name: "Partnerships & Research Mobilisation",
    lead: { name: "Elizabeth Namugerwa" },
    members: [{ name: "Patrick Bahati" }, { name: "Steven Kiyemba" }],
    responsibilities: [
      "Identify funding opportunities and mobilise resources.",
      "Build strategic partnerships and stakeholder relationships.",
      "Conduct research and support evidence-based project development.",
      "Coordinate grant applications and partnership initiatives.",
    ],
  },
  {
    name: "Administration & Finance",
    lead: { name: "Racheal Nabibisi" },
    members: [{ name: "Edward Kibuuka" }, { name: "Solomon Kiggundu" }],
    responsibilities: [
      "Coordinate organisational administration and operations.",
      "Manage financial records, budgets and accountability.",
      "Maintain organisational documents and membership records.",
      "Support financial planning and resource management.",
    ],
  },
  {
    name: "Programmes & Community Engagement",
    lead: { name: "Moses Muwanguzi" },
    members: [{ name: "Brenda Nakakembo" }, { name: "Moureen Kyamulabi" }],
    responsibilities: [
      "Develop and coordinate organisational programmes and projects.",
      "Identify community needs and opportunities.",
      "Facilitate community engagement and stakeholder participation.",
      "Support programme planning, implementation and reporting.",
    ],
  },
  {
    name: "Communication & Visibility",
    lead: { name: "Patricia Nakanjako" },
    members: [{ name: "Mercy Kugumisiriza" }, { name: "Matthew Mujabi" }],
    responsibilities: [
      "Manage organisational communication and public relations.",
      "Coordinate social media platforms and digital engagement.",
      "Develop communication materials and visibility strategies.",
      "Document and share organisational activities, achievements and stories.",
    ],
  },
  {
    name: "Monitoring, Evaluation & Learning (MEL)",
    lead: { name: "Jessy Ssekyewa" },
    members: [{ name: "Valerie Nalubega" }, { name: "Alex Kawooya" }],
    responsibilities: [
      "Monitor organisational activities and departmental progress.",
      "Develop monitoring and reporting tools.",
      "Document achievements, results and lessons learned.",
      "Promote accountability, organisational learning and continuous improvement.",
    ],
  },
];