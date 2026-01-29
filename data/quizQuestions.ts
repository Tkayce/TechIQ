export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink Text Markup Language"
    ],
    correctAnswer: 0,
    explanation: "HTML stands for Hyper Text Markup Language, which is used to create web pages.",
    category: "Web Development"
  },
  {
    id: 2,
    question: "Which programming language is mainly used for web browsers?",
    options: [
      "Python",
      "Java",
      "JavaScript",
      "C++"
    ],
    correctAnswer: 2,
    explanation: "JavaScript is the main programming language used in web browsers to make websites interactive.",
    category: "Programming"
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets"
    ],
    correctAnswer: 1,
    explanation: "CSS stands for Cascading Style Sheets, used to style and design web pages.",
    category: "Web Development"
  },
  {
    id: 4,
    question: "Which company created the iPhone?",
    options: [
      "Google",
      "Microsoft",
      "Samsung",
      "Apple"
    ],
    correctAnswer: 3,
    explanation: "Apple created the iPhone, which was first released in 2007.",
    category: "Technology"
  },
  {
    id: 5,
    question: "What does 'www' stand for in web addresses?",
    options: [
      "World Wide Web",
      "World Web Wide",
      "Web World Wide",
      "Wide World Web"
    ],
    correctAnswer: 0,
    explanation: "WWW stands for World Wide Web, the system of linked documents accessed via the internet.",
    category: "Internet"
  },
  {
    id: 6,
    question: "Which of these is a popular social media platform?",
    options: [
      "Microsoft Word",
      "Facebook",
      "Adobe Photoshop",
      "Google Chrome"
    ],
    correctAnswer: 1,
    explanation: "Facebook is a popular social media platform where people connect and share content.",
    category: "Social Media"
  },
  {
    id: 7,
    question: "What does 'USB' stand for?",
    options: [
      "Universal Serial Bus",
      "United System Bus",
      "Universal System Base",
      "United Serial Base"
    ],
    correctAnswer: 0,
    explanation: "USB stands for Universal Serial Bus, a standard for connecting devices to computers.",
    category: "Hardware"
  },
  {
    id: 8,
    question: "Which search engine is most popular worldwide?",
    options: [
      "Bing",
      "Yahoo",
      "Google",
      "DuckDuckGo"
    ],
    correctAnswer: 2,
    explanation: "Google is the most popular search engine worldwide, used by billions of people daily.",
    category: "Internet"
  },
  {
    id: 9,
    question: "What does 'WiFi' allow you to do?",
    options: [
      "Connect to the internet wirelessly",
      "Make phone calls",
      "Take photos",
      "Play music"
    ],
    correctAnswer: 0,
    explanation: "WiFi allows devices to connect to the internet without using cables, providing wireless internet access.",
    category: "Networking"
  },
  {
    id: 10,
    question: "Which of these is an operating system?",
    options: [
      "Microsoft Word",
      "Google Chrome",
      "Windows",
      "Adobe Photoshop"
    ],
    correctAnswer: 2,
    explanation: "Windows is an operating system made by Microsoft that runs on many computers around the world.",
    category: "Operating Systems"
  }
];