export type CertificationGroup = {
  issuer: string;
  items: string[];
};

export const certificationGroups: CertificationGroup[] = [
  {
    issuer: "DataCamp",
    items: [
      "Artificial Intelligence Fundamentals",
      "Programming Fundamentals",
      "Data Analysis",
      "Android Development Fundamentals",
      "SQL Fundamentals",
      "OpenAI API Integration",
      "Python Intermediate",
    ],
  },
];
