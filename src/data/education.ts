export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "kongu-be-cs",
    degree: "B.E.",
    field: "Computer Science",
    institution: "Kongu Engineering College",
    location: "Erode, India",
    duration: "May 2016 – Mar 2020",
    grade: "CGPA: 7.99",
  },
];
