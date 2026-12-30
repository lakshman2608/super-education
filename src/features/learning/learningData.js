export const classes = [
  { number: 6, grade: "Grade VI" },
  { number: 7, grade: "Grade VII" },
  { number: 8, grade: "Grade VIII" },
  { number: 9, grade: "Grade IX" },
  { number: 10, grade: "Grade X" },
];

export const subjects = [
  { name: "Science", icon: "flask", tone: "blue" },
  { name: "Maths", icon: "calculator", tone: "gold" },
  { name: "Social", icon: "globe", tone: "pink" },
  { name: "Biology", icon: "leaf", tone: "green" },
];

export const chapters = Array.from({ length: 10 }, (_, index) => ({
  id: `chapter-${index + 1}`,
  title: `Chapter ${index + 1} Title`,
  youtubeVideo: index === 0 ? "https://youtu.be/v80w3htJNyQ?si=S3yBocYLAV_XgRxB" : "",
}));
