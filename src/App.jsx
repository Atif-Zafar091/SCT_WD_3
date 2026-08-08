import React, { useState, useEffect, useMemo, useCallback } from 'react';

// ==========================================
// 1. QUIZ DATA (20 Questions per Category)
// ==========================================
const QUIZ_DATA = {
  technology: [
    {
      id: 'tech_1',
      category: 'Technology',
      type: 'single',
      question: 'Which company created the React.js library?',
      options: ['Google', 'Meta (Facebook)', 'Microsoft', 'Apple'],
      correctAnswer: 'Meta (Facebook)',
      explanation: 'React was created by Jordan Walke, a software engineer at Facebook (now Meta), in 2011.'
    },
    {
      id: 'tech_2',
      category: 'Technology',
      type: 'boolean',
      question: 'HTML is considered a programming language.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'HTML is a Markup Language used for structuring content, not a programming language.'
    },
    {
      id: 'tech_3',
      category: 'Technology',
      type: 'blank',
      question: 'What does CSS stand for?',
      options: [],
      correctAnswer: 'Cascading Style Sheets',
      explanation: 'CSS stands for Cascading Style Sheets, used to format layout and presentation on web pages.'
    },
    {
      id: 'tech_4',
      category: 'Technology',
      type: 'multiple',
      question: 'Which of the following are built-in JavaScript array methods?',
      options: ['map()', 'filter()', 'push()', 'compile()'],
      correctAnswer: ['map()', 'filter()', 'push()'],
      explanation: 'map(), filter(), and push() are array methods in JS. compile() is not an array method.'
    },
    {
      id: 'tech_5',
      category: 'Technology',
      type: 'single',
      question: 'What does GPU stand for?',
      options: ['General Processing Unit', 'Graphics Processing Unit', 'Graphical Power Unit', 'Global Positioning Unit'],
      correctAnswer: 'Graphics Processing Unit',
      explanation: 'GPU stands for Graphics Processing Unit, specialized for rendering images and video.'
    },
    {
      id: 'tech_6',
      category: 'Technology',
      type: 'boolean',
      question: 'Python is a statically typed programming language.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'Python is dynamically typed; variable types are determined at runtime.'
    },
    {
      id: 'tech_7',
      category: 'Technology',
      type: 'blank',
      question: 'What protocol is used for secure communications over a computer network?',
      options: [],
      correctAnswer: 'HTTPS',
      explanation: 'HTTPS (Hypertext Transfer Protocol Secure) encrypts communication between browser and server.'
    },
    {
      id: 'tech_8',
      category: 'Technology',
      type: 'multiple',
      question: 'Which of the following are popular operating system kernels or OSs?',
      options: ['Linux', 'macOS', 'Windows', 'HTTP'],
      correctAnswer: ['Linux', 'macOS', 'Windows'],
      explanation: 'HTTP is a network protocol, while Linux, macOS, and Windows are operating systems.'
    },
    {
      id: 'tech_9',
      category: 'Technology',
      type: 'single',
      question: 'Who is widely considered the father of modern Computer Science?',
      options: ['Steve Jobs', 'Alan Turing', 'Bill Gates', 'Charles Babbage'],
      correctAnswer: 'Alan Turing',
      explanation: 'Alan Turing provided the formalization of concepts of algorithm and computation with the Turing machine.'
    },
    {
      id: 'tech_10',
      category: 'Technology',
      type: 'boolean',
      question: 'HTTP status code 404 indicates "Internal Server Error".',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'HTTP 404 means "Not Found". HTTP 500 represents "Internal Server Error".'
    },
    {
      id: 'tech_11',
      category: 'Technology',
      type: 'blank',
      question: 'What server-side JavaScript runtime environment was created by Ryan Dahl in 2009?',
      options: [],
      correctAnswer: 'Node.js',
      explanation: 'Node.js allows developers to execute JavaScript code outside a web browser.'
    },
    {
      id: 'tech_12',
      category: 'Technology',
      type: 'multiple',
      question: 'Which of these are Relational Database Management Systems (RDBMS)?',
      options: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
      correctAnswer: ['PostgreSQL', 'MySQL', 'SQLite'],
      explanation: 'MongoDB is a NoSQL document database, while PostgreSQL, MySQL, and SQLite are RDBMS.'
    },
    {
      id: 'tech_13',
      category: 'Technology',
      type: 'single',
      question: 'Which data structure follows the LIFO (Last In First Out) principle?',
      options: ['Queue', 'Stack', 'Linked List', 'Tree'],
      correctAnswer: 'Stack',
      explanation: 'A Stack processes items in Last In First Out (LIFO) order, like a stack of plates.'
    },
    {
      id: 'tech_14',
      category: 'Technology',
      type: 'boolean',
      question: 'Git and GitHub are the exact same product.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'Git is a distributed version control tool. GitHub is a cloud service for hosting Git repositories.'
    },
    {
      id: 'tech_15',
      category: 'Technology',
      type: 'blank',
      question: 'What keyword in JavaScript declares a block-scoped reassignable variable?',
      options: [],
      correctAnswer: 'let',
      explanation: '`let` declares block-scoped variables that can be reassigned.'
    },
    {
      id: 'tech_16',
      category: 'Technology',
      type: 'multiple',
      question: 'Which of the following are major Cloud Providers?',
      options: ['Amazon Web Services (AWS)', 'Microsoft Azure', 'Google Cloud Platform (GCP)', 'Docker'],
      correctAnswer: ['Amazon Web Services (AWS)', 'Microsoft Azure', 'Google Cloud Platform (GCP)'],
      explanation: 'AWS, Azure, and GCP are cloud providers. Docker is a containerization platform.'
    },
    {
      id: 'tech_17',
      category: 'Technology',
      type: 'single',
      question: 'What is the standard port number for HTTP traffic?',
      options: ['21', '80', '443', '8080'],
      correctAnswer: '80',
      explanation: 'Port 80 is used for unencrypted HTTP web traffic, while port 443 is for HTTPS.'
    },
    {
      id: 'tech_18',
      category: 'Technology',
      type: 'boolean',
      question: 'TypeScript is a strongly typed superset of JavaScript.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'TypeScript adds static typing capabilities to standard JavaScript.'
    },
    {
      id: 'tech_19',
      category: 'Technology',
      type: 'blank',
      question: 'What binary number base uses 16 digits (0-9 and A-F)?',
      options: [],
      correctAnswer: 'Hexadecimal',
      explanation: 'Hexadecimal (base-16) uses digits 0-9 and letters A-F to represent values.'
    },
    {
      id: 'tech_20',
      category: 'Technology',
      type: 'single',
      question: 'Which CSS property is used to create space around elements, outside of any defined borders?',
      options: ['padding', 'margin', 'border-spacing', 'gap'],
      correctAnswer: 'margin',
      explanation: 'Margin creates space outside elements; padding creates space inside elements.'
    }
  ],

  general: [
    {
      id: 'gen_1',
      category: 'General Knowledge',
      type: 'single',
      question: 'What is the capital city of France?',
      options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
      correctAnswer: 'Paris',
      explanation: 'Paris is the capital and most populous city of France.'
    },
    {
      id: 'gen_2',
      category: 'General Knowledge',
      type: 'boolean',
      question: 'The Great Wall of China is visible from space with the naked eye.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'NASA confirms that the Great Wall is generally not visible to the naked eye from low Earth orbit.'
    },
    {
      id: 'gen_3',
      category: 'General Knowledge',
      type: 'blank',
      question: 'What is the largest ocean on Earth?',
      options: [],
      correctAnswer: 'Pacific Ocean',
      explanation: 'The Pacific Ocean is the largest and deepest ocean on Earth.'
    },
    {
      id: 'gen_4',
      category: 'General Knowledge',
      type: 'multiple',
      question: 'Which of the following countries are in Europe?',
      options: ['Germany', 'Spain', 'Japan', 'Italy'],
      correctAnswer: ['Germany', 'Spain', 'Italy'],
      explanation: 'Germany, Spain, and Italy are European countries. Japan is in Asia.'
    },
    {
      id: 'gen_5',
      category: 'General Knowledge',
      type: 'single',
      question: 'What is the official currency of Japan?',
      options: ['Yuan', 'Won', 'Yen', 'Dollar'],
      correctAnswer: 'Yen',
      explanation: 'The Yen is the official currency of Japan.'
    },
    {
      id: 'gen_6',
      category: 'General Knowledge',
      type: 'boolean',
      question: 'Antarctica is classified as a desert.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Because it receives very little precipitation per year, Antarctica is technically a polar desert.'
    },
    {
      id: 'gen_7',
      category: 'General Knowledge',
      type: 'blank',
      question: 'Who painted the Mona Lisa?',
      options: [],
      correctAnswer: 'Leonardo da Vinci',
      explanation: 'The Mona Lisa was painted by the Italian Renaissance artist Leonardo da Vinci.'
    },
    {
      id: 'gen_8',
      category: 'General Knowledge',
      type: 'multiple',
      question: 'Which of the following are traditional primary colors in painter art theory?',
      options: ['Red', 'Blue', 'Yellow', 'Green'],
      correctAnswer: ['Red', 'Blue', 'Yellow'],
      explanation: 'In traditional color theory (RYB), Red, Blue, and Yellow are the primary colors.'
    },
    {
      id: 'gen_9',
      category: 'General Knowledge',
      type: 'single',
      question: 'How many continents are there on Earth?',
      options: ['5', '6', '7', '8'],
      correctAnswer: '7',
      explanation: 'The 7 traditional continents are Asia, Africa, North America, South America, Antarctica, Europe, and Australia.'
    },
    {
      id: 'gen_10',
      category: 'General Knowledge',
      type: 'boolean',
      question: 'Venice is a famous city located in Italy.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Venice is the capital of northern Italy’s Veneto region, famous for its canals.'
    },
    {
      id: 'gen_11',
      category: 'General Knowledge',
      type: 'blank',
      question: 'What country is known as the Land of the Rising Sun?',
      options: [],
      correctAnswer: 'Japan',
      explanation: 'Japan is often called the Land of the Rising Sun due to its eastern location.'
    },
    {
      id: 'gen_12',
      category: 'General Knowledge',
      type: 'multiple',
      question: 'Which of these animals are mammals?',
      options: ['Dolphin', 'Elephant', 'Bat', 'Eagle'],
      correctAnswer: ['Dolphin', 'Elephant', 'Bat'],
      explanation: 'Dolphins, Elephants, and Bats are warm-blooded mammals. Eagles are birds.'
    },
    {
      id: 'gen_13',
      category: 'General Knowledge',
      type: 'single',
      question: 'In what year did World War II officially end?',
      options: ['1918', '1939', '1945', '1950'],
      correctAnswer: '1945',
      explanation: 'World War II concluded in September 1945.'
    },
    {
      id: 'gen_14',
      category: 'General Knowledge',
      type: 'boolean',
      question: 'Light travels faster than sound.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Light travels at ~300,000 km/s, whereas sound travels at ~343 m/s in air.'
    },
    {
      id: 'gen_15',
      category: 'General Knowledge',
      type: 'blank',
      question: 'What language has the highest number of native speakers globally?',
      options: [],
      correctAnswer: 'Mandarin Chinese',
      explanation: 'Mandarin Chinese has over 900 million native speakers worldwide.'
    },
    {
      id: 'gen_16',
      category: 'General Knowledge',
      type: 'multiple',
      question: 'Which of the following are permanent members of the UN Security Council?',
      options: ['United States', 'United Kingdom', 'France', 'Canada'],
      correctAnswer: ['United States', 'United Kingdom', 'France'],
      explanation: 'The 5 permanent members are China, France, Russia, the UK, and the USA.'
    },
    {
      id: 'gen_17',
      category: 'General Knowledge',
      type: 'single',
      question: 'What is the longest river in the world?',
      options: ['Amazon River', 'Nile River', 'Mississippi River', 'Yangtze River'],
      correctAnswer: 'Nile River',
      explanation: 'The Nile River in Africa is traditionally recognized as the longest river (~6,650 km).'
    },
    {
      id: 'gen_18',
      category: 'General Knowledge',
      type: 'boolean',
      question: 'The United States bought Alaska from Russia in 1867.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'The US purchased Alaska from the Russian Empire for $7.2 million.'
    },
    {
      id: 'gen_19',
      category: 'General Knowledge',
      type: 'blank',
      question: 'What instrument is used to measure atmospheric pressure?',
      options: [],
      correctAnswer: 'Barometer',
      explanation: 'A barometer is a scientific instrument used to measure air pressure.'
    },
    {
      id: 'gen_20',
      category: 'General Knowledge',
      type: 'single',
      question: 'Which element makes up the majority of Earth’s atmosphere?',
      options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
      correctAnswer: 'Nitrogen',
      explanation: 'Nitrogen makes up roughly 78% of Earth’s atmosphere.'
    }
  ],

  science: [
    {
      id: 'sci_1',
      category: 'Science',
      type: 'single',
      question: 'What is the chemical symbol for Gold?',
      options: ['Ag', 'Au', 'Fe', 'Gd'],
      correctAnswer: 'Au',
      explanation: 'Au comes from the Latin word for gold, "Aurum".'
    },
    {
      id: 'sci_2',
      category: 'Science',
      type: 'boolean',
      question: 'Sound travels faster through air than through water.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'Sound travels roughly 4.3 times faster in water than in air because water is denser.'
    },
    {
      id: 'sci_3',
      category: 'Science',
      type: 'blank',
      question: 'What gas do plants absorb from the atmosphere for photosynthesis?',
      options: [],
      correctAnswer: 'Carbon Dioxide',
      explanation: 'Plants absorb Carbon Dioxide ($CO_2$) and release Oxygen during photosynthesis.'
    },
    {
      id: 'sci_4',
      category: 'Science',
      type: 'multiple',
      question: 'Which of the following elements are Noble Gases?',
      options: ['Helium', 'Neon', 'Argon', 'Chlorine'],
      correctAnswer: ['Helium', 'Neon', 'Argon'],
      explanation: 'Helium, Neon, and Argon are inert Noble Gases. Chlorine is a Halogen.'
    },
    {
      id: 'sci_5',
      category: 'Science',
      type: 'single',
      question: 'Which organelle is known as the powerhouse of the cell?',
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Endoplasmic Reticulum'],
      correctAnswer: 'Mitochondria',
      explanation: 'Mitochondria produce the energy currency (ATP) required by cellular biological processes.'
    },
    {
      id: 'sci_6',
      category: 'Science',
      type: 'boolean',
      question: 'Electrons have a positive electrical charge.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'Electrons have a negative charge. Protons have a positive charge.'
    },
    {
      id: 'sci_7',
      category: 'Science',
      type: 'blank',
      question: 'What subatomic particle has no electric charge?',
      options: [],
      correctAnswer: 'Neutron',
      explanation: 'Neutrons reside in the atomic nucleus and carry zero electric charge.'
    },
    {
      id: 'sci_8',
      category: 'Science',
      type: 'multiple',
      question: 'Which of the following are planets in our Solar System?',
      options: ['Mars', 'Neptune', 'Saturn', 'Titan'],
      correctAnswer: ['Mars', 'Neptune', 'Saturn'],
      explanation: 'Mars, Neptune, and Saturn are planets. Titan is a moon of Saturn.'
    },
    {
      id: 'sci_9',
      category: 'Science',
      type: 'single',
      question: 'What is the speed of light in a vacuum approximately?',
      options: ['150,000 km/s', '300,000 km/s', '500,000 km/s', '1,000,000 km/s'],
      correctAnswer: '300,000 km/s',
      explanation: 'Light travels at approximately 299,792 km/s (or ~300,000 km/s) in a vacuum.'
    },
    {
      id: 'sci_10',
      category: 'Science',
      type: 'boolean',
      question: 'Absolute Zero corresponds to 0 degrees Celsius.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: 'Absolute Zero is 0 Kelvin, which equals -273.15 degrees Celsius.'
    },
    {
      id: 'sci_11',
      category: 'Science',
      type: 'blank',
      question: 'What fundamental force keeps planets in orbit around the Sun?',
      options: [],
      correctAnswer: 'Gravity',
      explanation: 'Gravitational force attracts objects with mass toward one another.'
    },
    {
      id: 'sci_12',
      category: 'Science',
      type: 'multiple',
      question: 'Which of the following are fundamental states of matter?',
      options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
      correctAnswer: ['Solid', 'Liquid', 'Gas', 'Plasma'],
      explanation: 'Solid, Liquid, Gas, and Plasma are all fundamental states of matter.'
    },
    {
      id: 'sci_13',
      category: 'Science',
      type: 'single',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
      correctAnswer: 'Mars',
      explanation: 'Mars is called the Red Planet due to iron oxide (rust) on its surface.'
    },
    {
      id: 'sci_14',
      category: 'Science',
      type: 'boolean',
      question: 'DNA stands for Deoxyribonucleic Acid.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'DNA is the hereditary material in humans and almost all other organisms.'
    },
    {
      id: 'sci_15',
      category: 'Science',
      type: 'blank',
      question: 'What is the hardest naturally occurring substance on Earth?',
      options: [],
      correctAnswer: 'Diamond',
      explanation: 'Diamond is an allotrope of carbon and ranks 10 on the Mohs scale of hardness.'
    },
    {
      id: 'sci_16',
      category: 'Science',
      type: 'multiple',
      question: 'Which of these systems are human organ systems?',
      options: ['Nervous System', 'Circulatory System', 'Respiratory System', 'Ecosystem'],
      correctAnswer: ['Nervous System', 'Circulatory System', 'Respiratory System'],
      explanation: 'An ecosystem is a biological community, not an organ system.'
    },
    {
      id: 'sci_17',
      category: 'Science',
      type: 'single',
      question: 'How many chromosomes are in a normal human body cell?',
      options: ['23', '46', '48', '52'],
      correctAnswer: '46',
      explanation: 'Human somatic cells normally contain 46 chromosomes (23 pairs).'
    },
    {
      id: 'sci_18',
      category: 'Science',
      type: 'boolean',
      question: 'Water expands when it freezes into ice.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Water expands as it freezes because hydrogen bonds form a crystalline structure that is less dense.'
    },
    {
      id: 'sci_19',
      category: 'Science',
      type: 'blank',
      question: 'What scale is used to measure the acidity or alkalinity of a solution?',
      options: [],
      correctAnswer: 'pH scale',
      explanation: 'The pH scale ranges from 0 to 14, where 7 is neutral.'
    },
    {
      id: 'sci_20',
      category: 'Science',
      type: 'single',
      question: 'What gas is essential for human respiration?',
      options: ['Nitrogen', 'Carbon Monoxide', 'Oxygen', 'Helium'],
      correctAnswer: 'Oxygen',
      explanation: 'Oxygen is required by human cells to generate energy via aerobic metabolism.'
    }
  ]
};

// ==========================================
// 2. HELPER UTILS (Shuffle & Verification)
// ==========================================
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const checkAnswerCorrectness = (question, userAnswer) => {
  if (!userAnswer) return false;

  if (question.type === 'single' || question.type === 'boolean') {
    return userAnswer === question.correctAnswer;
  }

  if (question.type === 'blank') {
    const formattedUser = userAnswer.trim().toLowerCase();
    const formattedCorrect = question.correctAnswer.trim().toLowerCase();
    return formattedUser === formattedCorrect;
  }

  if (question.type === 'multiple') {
    if (!Array.isArray(userAnswer)) return false;
    const sortedUser = [...userAnswer].sort();
    const sortedCorrect = [...question.correctAnswer].sort();
    return (
      sortedUser.length === sortedCorrect.length &&
      sortedUser.every((val, index) => val === sortedCorrect[index])
    );
  }

  return false;
};

// ==========================================
// 3. MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Theme State
  const [theme, setTheme] = useState(() => localStorage.getItem('quiz_theme') || 'dark');

  // Navigation State: 'home' | 'categories' | 'quiz' | 'result'
  const [view, setView] = useState('home');

  // Active Category & Selected Questions
  const [selectedCategoryKey, setSelectedCategoryKey] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // User Interactive Answers State
  // Format: { [questionId]: answerValue }
  const [answers, setAnswers] = useState({});
  // Format: { [questionId]: true/false }
  const [submittedStatus, setSubmittedStatus] = useState({});

  // Timer State (15 Seconds per question)
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // High Scores in LocalStorage: { technology: 0, general: 0, science: 0 }
  const [highScores, setHighScores] = useState(() => {
    const saved = localStorage.getItem('quiz_high_scores');
    return saved ? JSON.parse(saved) : { technology: 0, general: 0, science: 0 };
  });

  // Loader state for seamless transitions
  const [isLoading, setIsLoading] = useState(false);

  // Apply Theme Switch Effect
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('quiz_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // ------------------------------------------
  // GAME SETUP & NAVIGATION LOGIC
  // ------------------------------------------
  const startCategory = useCallback((categoryKey) => {
    setIsLoading(true);
    setSelectedCategoryKey(categoryKey);

    setTimeout(() => {
      const rawQuestions = QUIZ_DATA[categoryKey] || [];
      // Pick 10 random questions
      const selected10 = shuffleArray(rawQuestions).slice(0, 10);

      // Shuffle options inside each question
      const preparedQuestions = selected10.map((q) => {
        if (q.type === 'single' || q.type === 'multiple') {
          return { ...q, options: shuffleArray(q.options) };
        }
        return q;
      });

      setActiveQuestions(preparedQuestions);
      setCurrentIndex(0);
      setAnswers({});
      setSubmittedStatus({});
      setTimeLeft(15);
      setIsTimerRunning(true);
      setView('quiz');
      setIsLoading(false);
    }, 400);
  }, []);

  const currentQuestion = useMemo(() => {
    return activeQuestions[currentIndex] || null;
  }, [activeQuestions, currentIndex]);

  // Handle Answer Selection Input
  const handleAnswerChange = (questionId, value) => {
    if (submittedStatus[questionId]) return; // Locked if submitted

    setAnswers((prev) => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Submit Answer Logic
  const handleSubmitAnswer = useCallback(() => {
    if (!currentQuestion) return;
    const qId = currentQuestion.id;

    // Lock current question
    setSubmittedStatus((prev) => ({
      ...prev,
      [qId]: true
    }));

    // Stop Timer
    setIsTimerRunning(false);
  }, [currentQuestion]);

  // Next Question / Finish Quiz Handler
  const handleNextQuestion = () => {
    if (currentIndex < activeQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setTimeLeft(15);
      // If next question wasn't submitted yet, start timer
      const nextQId = activeQuestions[nextIdx].id;
      if (!submittedStatus[nextQId]) {
        setIsTimerRunning(true);
      } else {
        setIsTimerRunning(false);
      }
    } else {
      // Calculate & Finish Quiz
      finishQuiz();
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      setIsTimerRunning(false); // Pause timer on previous locked answers
    }
  };

  // Timer Countdown Effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      // Time run out! Lock & auto submit
      handleSubmitAnswer();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, handleSubmitAnswer]);

  // Finish Quiz & Calculate Final Score
  const finishQuiz = () => {
    setIsLoading(true);

    let correctCount = 0;
    activeQuestions.forEach((q) => {
      const uAns = answers[q.id];
      if (checkAnswerCorrectness(q, uAns)) {
        correctCount += 1;
      }
    });

    const finalScore = correctCount * 10; // 10 pts per question

    // Update High Score if needed
    if (selectedCategoryKey && finalScore > (highScores[selectedCategoryKey] || 0)) {
      const updatedScores = {
        ...highScores,
        [selectedCategoryKey]: finalScore
      };
      setHighScores(updatedScores);
      localStorage.setItem('quiz_high_scores', JSON.stringify(updatedScores));
    }

    setTimeout(() => {
      setIsTimerRunning(false);
      setView('result');
      setIsLoading(false);
    }, 500);
  };

  // Score statistics computed on the fly
  const quizResultsSummary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    activeQuestions.forEach((q) => {
      const uAns = answers[q.id];
      const isSub = submittedStatus[q.id];

      if (!uAns || (Array.isArray(uAns) && uAns.length === 0)) {
        unanswered++;
      } else if (checkAnswerCorrectness(q, uAns)) {
        correct++;
      } else {
        wrong++;
      }
    });

    const score = correct * 10;
    const percentage = Math.round((correct / (activeQuestions.length || 10)) * 100);

    let badge = '📚 Keep Practicing!';
    if (percentage === 100) badge = '🏆 Grand Master!';
    else if (percentage >= 80) badge = '🌟 Quiz Master!';
    else if (percentage >= 60) badge = '👍 Great Job!';

    return { correct, wrong, unanswered, score, percentage, badge };
  }, [activeQuestions, answers, submittedStatus]);

  // Category Configuration Meta
  const categoriesList = [
    {
      key: 'technology',
      title: 'Technology',
      icon: '💻',
      description: 'Test your knowledge on Web Dev, Software Engineering, CS fundamentals & Hardware.',
      totalQuestions: 20
    },
    {
      key: 'general',
      title: 'General Knowledge',
      icon: '🌍',
      description: 'Explore world geography, history, arts, culture, and general world trivia.',
      totalQuestions: 20
    },
    {
      key: 'science',
      title: 'Science',
      icon: '🔬',
      description: 'Challenge yourself with Biology, Physics, Chemistry, and Space Exploration.',
      totalQuestions: 20
    }
  ];

  return (
    <div className="app-container">
      {/* Dynamic Embedded Styling */}
      <style>{styles}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setView('home')}>
          <span className="brand-icon">⚡</span>
          <span className="brand-title">QuizPulse</span>
        </div>
        <div className="nav-actions">
          {view !== 'home' && (
            <button className="nav-btn" onClick={() => setView('home')}>
              Home
            </button>
          )}
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle Dark/Light Mode">
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      {/* LOADER OVERLAY */}
      {isLoading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
          <p>Preparing Quiz Experience...</p>
        </div>
      )}

      {/* MAIN VIEW ROUTING */}
      <main className="content-container">
        {/* 1. HOME VIEW */}
        {view === 'home' && (
          <div className="home-card fade-in">
            <span className="home-hero-icon">🎮</span>
            <h1 className="home-title">TEST Knowledge Across Domains</h1>
            <p className="home-subtitle">
Challenge yourself with interactive quizzes featuring timed questions, instant feedback, and multiple question formats.            </p>
            <div className="home-features">
              <div className="feature-pill">⏱️ 15-Second Timer</div>
              <div className="feature-pill">🔀 Randomized Questions & Answers</div>
              <div className="feature-pill">📝 Multiple Question Types</div>
              <div className="feature-pill">🏆 High Score Tracking</div>
            </div>
            <button className="primary-btn pulse" onClick={() => setView('categories')}>
              Start Quiz
            </button>
          </div>
        )}

        {/* 2. CATEGORIES VIEW */}
        {view === 'categories' && (
          <div className="categories-wrapper fade-in">
            <h2 className="section-title">Select a Category</h2>
            <p className="section-subtitle">Choose a domain to start your 10-question quiz round.</p>

            <div className="categories-grid">
              {categoriesList.map((cat) => (
                <div className="category-card" key={cat.key}>
                  <div className="category-header">
                    <span className="category-icon">{cat.icon}</span>
                    <span className="high-score-badge">
                      Best: {highScores[cat.key] || 0} pts
                    </span>
                  </div>
                  <h3 className="category-title">{cat.title}</h3>
                  <p className="category-desc">{cat.description}</p>
                  <div className="category-footer">
                    <span className="total-q">{cat.totalQuestions} Questions Available</span>
                    <button className="secondary-btn" onClick={() => startCategory(cat.key)}>
                      Select Quiz →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. QUIZ PLAY VIEW */}
        {view === 'quiz' && currentQuestion && (
          <div className="quiz-card fade-in">
            {/* Top Info Bar */}
            <div className="quiz-header">
              <div>
                <span className="badge category-badge">
                  {categoriesList.find((c) => c.key === selectedCategoryKey)?.icon}{' '}
                  {currentQuestion.category}
                </span>
                <span className="question-count">
                  Question {currentIndex + 1} of {activeQuestions.length}
                </span>
              </div>
              {/* Timer Circular/Badge */}
              <div className={`timer-badge ${timeLeft <= 5 ? 'warning' : ''}`}>
                ⏱️ {timeLeft}s
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Card Component */}
            <QuestionCard
              question={currentQuestion}
              userAnswer={answers[currentQuestion.id]}
              isSubmitted={!!submittedStatus[currentQuestion.id]}
              onAnswerChange={(val) => handleAnswerChange(currentQuestion.id, val)}
            />

            {/* Action Bar */}
            <div className="quiz-actions">
              <button
                className="secondary-btn"
                onClick={handlePrevQuestion}
                disabled={currentIndex === 0}
              >
                ← Previous
              </button>

              {!submittedStatus[currentQuestion.id] ? (
                <button
                  className="primary-btn"
                  onClick={handleSubmitAnswer}
                  disabled={
                    answers[currentQuestion.id] === undefined ||
                    answers[currentQuestion.id] === '' ||
                    (Array.isArray(answers[currentQuestion.id]) &&
                      answers[currentQuestion.id].length === 0)
                  }
                >
                  Submit Answer
                </button>
              ) : (
                <button className="primary-btn" onClick={handleNextQuestion}>
                  {currentIndex === activeQuestions.length - 1 ? 'View Final Results 🏆' : 'Next Question →'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* 4. RESULT VIEW */}
        {view === 'result' && (
          <div className="result-card fade-in">
            <div className="result-header">
              <span className="badge-badge">{quizResultsSummary.badge}</span>
              <h2 className="result-title">Quiz Completed!</h2>
              <p className="result-score">
                You scored <span>{quizResultsSummary.score}</span> / {activeQuestions.length * 10} Points
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat-box">
                <span className="stat-label">Percentage</span>
                <span className="stat-value primary">{quizResultsSummary.percentage}%</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">Correct</span>
                <span className="stat-value correct">{quizResultsSummary.correct}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">Wrong</span>
                <span className="stat-value wrong">{quizResultsSummary.wrong}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">Unanswered</span>
                <span className="stat-value warning-stat">{quizResultsSummary.unanswered}</span>
              </div>
            </div>

            {/* Detailed Question Review List */}
            <div className="review-section">
              <h3>Question Breakdown</h3>
              <div className="review-list">
                {activeQuestions.map((q, idx) => {
                  const uAns = answers[q.id];
                  const isCorrect = checkAnswerCorrectness(q, uAns);
                  return (
                    <div
                      key={q.id}
                      className={`review-item ${isCorrect ? 'item-correct' : 'item-wrong'}`}
                    >
                      <div className="review-item-header">
                        <span>
                          Q{idx + 1}: {q.question}
                        </span>
                        <span>{isCorrect ? '✅ Correct' : '❌ Wrong'}</span>
                      </div>
                      <p className="review-ans-text">
                        <strong>Your Answer:</strong>{' '}
                        {Array.isArray(uAns) ? uAns.join(', ') : uAns || 'No Answer Provided'}
                      </p>
                      {!isCorrect && (
                        <p className="review-correct-text">
                          <strong>Correct Answer:</strong>{' '}
                          {Array.isArray(q.correctAnswer)
                            ? q.correctAnswer.join(', ')
                            : q.correctAnswer}
                        </p>
                      )}
                      <p className="review-explanation">💡 {q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Result Navigation Buttons */}
            <div className="result-actions">
              <button
                className="secondary-btn"
                onClick={() => startCategory(selectedCategoryKey)}
              >
                🔄 Restart Quiz
              </button>
              <button className="secondary-btn" onClick={() => setView('categories')}>
                📂 Choose Category
              </button>
              <button className="primary-btn" onClick={() => setView('home')}>
                🏠 Back to Home
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ==========================================
// 4. QUESTION CARD SUB-COMPONENT
// ==========================================
function QuestionCard({ question, userAnswer, isSubmitted, onAnswerChange }) {
  const isCorrect = useMemo(
    () => checkAnswerCorrectness(question, userAnswer),
    [question, userAnswer]
  );

  // Formatting helpers for multiple choice checkboxes
  const handleCheckboxToggle = (opt) => {
    if (isSubmitted) return;
    const currentList = Array.isArray(userAnswer) ? [...userAnswer] : [];
    if (currentList.includes(opt)) {
      onAnswerChange(currentList.filter((item) => item !== opt));
    } else {
      onAnswerChange([...currentList, opt]);
    }
  };

  return (
    <div className="question-body">
      <div className="question-type-pill">
        {question.type === 'single' && '🎯 Single Select'}
        {question.type === 'multiple' && '☑️ Multi Select (Choose All That Apply)'}
        {question.type === 'blank' && '✍️ Fill in the Blank'}
        {question.type === 'boolean' && '⚖️ True / False'}
      </div>

      <h3 className="question-text">{question.question}</h3>

      {/* INPUT RENDERERS */}

      {/* TYPE 1: SINGLE SELECT (Radio Buttons) */}
      {question.type === 'single' && (
        <div className="options-grid">
          {question.options.map((option, idx) => {
            const isSelected = userAnswer === option;
            let optionClass = 'option-card';

            if (isSubmitted) {
              if (option === question.correctAnswer) {
                optionClass += ' correct-option';
              } else if (isSelected && !isCorrect) {
                optionClass += ' wrong-option';
              }
            } else if (isSelected) {
              optionClass += ' selected';
            }

            return (
              <label key={idx} className={optionClass}>
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={isSelected}
                  disabled={isSubmitted}
                  onChange={() => onAnswerChange(option)}
                />
                <span className="option-text">{option}</span>
              </label>
            );
          })}
        </div>
      )}

      {/* TYPE 2: MULTI SELECT (Checkboxes) */}
      {question.type === 'multiple' && (
        <div className="options-grid">
          {question.options.map((option, idx) => {
            const selectedList = Array.isArray(userAnswer) ? userAnswer : [];
            const isSelected = selectedList.includes(option);
            const isTargetCorrect = question.correctAnswer.includes(option);

            let optionClass = 'option-card';

            if (isSubmitted) {
              if (isTargetCorrect) {
                optionClass += ' correct-option';
              } else if (isSelected && !isTargetCorrect) {
                optionClass += ' wrong-option';
              }
            } else if (isSelected) {
              optionClass += ' selected';
            }

            return (
              <label key={idx} className={optionClass}>
                <input
                  type="checkbox"
                  value={option}
                  checked={isSelected}
                  disabled={isSubmitted}
                  onChange={() => handleCheckboxToggle(option)}
                />
                <span className="option-text">{option}</span>
              </label>
            );
          })}
        </div>
      )}

      {/* TYPE 3: TRUE / FALSE */}
      {question.type === 'boolean' && (
        <div className="boolean-grid">
          {question.options.map((option, idx) => {
            const isSelected = userAnswer === option;
            let optionClass = 'option-card bool-card';

            if (isSubmitted) {
              if (option === question.correctAnswer) {
                optionClass += ' correct-option';
              } else if (isSelected && !isCorrect) {
                optionClass += ' wrong-option';
              }
            } else if (isSelected) {
              optionClass += ' selected';
            }

            return (
              <button
                key={idx}
                type="button"
                className={optionClass}
                disabled={isSubmitted}
                onClick={() => onAnswerChange(option)}
              >
                {option === 'True' ? '👍 True' : '👎 False'}
              </button>
            );
          })}
        </div>
      )}

      {/* TYPE 4: FILL IN THE BLANK */}
      {question.type === 'blank' && (
        <div className="blank-input-container">
          <input
            type="text"
            className={`text-input ${
              isSubmitted ? (isCorrect ? 'input-correct' : 'input-wrong') : ''
            }`}
            placeholder="Type your answer here..."
            value={userAnswer || ''}
            disabled={isSubmitted}
            onChange={(e) => onAnswerChange(e.target.value)}
          />
          {isSubmitted && !isCorrect && (
            <div className="text-answer-hint">
              Correct Answer: <strong>{question.correctAnswer}</strong>
            </div>
          )}
        </div>
      )}

      {/* FEEDBACK BANNER AFTER SUBMISSION */}
      {isSubmitted && (
        <div className={`feedback-banner ${isCorrect ? 'banner-correct' : 'banner-wrong'}`}>
          <div className="feedback-title">
            {isCorrect ? '✅ Correct Answer!' : '❌ Incorrect Answer!'}
          </div>
          <p className="feedback-explanation">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 5. EMBEDDED CSS STYLES (Light & Dark Support)
// ==========================================
const styles = `
  :root {
    --bg-primary: #f8fafc;
    --bg-card: #ffffff;
    --text-primary: #0f172a;
    --text-secondary: #64748b;
    --accent: #6366f1;
    --accent-hover: #4f46e5;
    --correct: #22c55e;
    --correct-bg: #f0fdf4;
    --wrong: #ef4444;
    --wrong-bg: #fef2f2;
    --border: #e2e8f0;
    --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);
  }

  [data-theme='dark'] {
    --bg-primary: #0f172a;
    --bg-card: #1e293b;
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --accent: #818cf8;
    --accent-hover: #6366f1;
    --correct: #4ade80;
    --correct-bg: #062c19;
    --wrong: #f87171;
    --wrong-bg: #3a1518;
    --border: #334155;
    --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    min-height: 100vh;
  }

  .app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* NAVBAR */
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 2rem;
    background-color: var(--bg-card);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .nav-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.5rem;
    font-weight: 800;
    cursor: pointer;
    background: linear-gradient(135deg, var(--accent), #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .nav-actions {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .theme-toggle, .nav-btn {
    background: transparent;
    border: 1px solid var(--border);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    color: var(--text-primary);
    font-weight: 600;
    cursor: pointer;
  }

  .theme-toggle:hover, .nav-btn:hover {
    background-color: var(--border);
  }

  /* LAYOUT CONTAINER */
  .content-container {
    flex: 1;
    max-width: 900px;
    width: 100%;
    margin: 2rem auto;
    padding: 0 1.5rem;
  }

  /* BUTTONS */
  .primary-btn {
    background-color: var(--accent);
    color: white;
    border: none;
    padding: 0.85rem 1.75rem;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25);
  }

  .primary-btn:hover:not(:disabled) {
    background-color: var(--accent-hover);
    transform: translateY(-1px);
  }

  .primary-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .secondary-btn {
    background: transparent;
    color: var(--text-primary);
    border: 1px solid var(--border);
    padding: 0.85rem 1.5rem;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
  }

  .secondary-btn:hover:not(:disabled) {
    background-color: var(--border);
  }

  /* HOME PAGE */
  .home-card {
    background-color: var(--bg-card);
    padding: 3.5rem 2rem;
    border-radius: 20px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    text-align: center;
  }

  .home-hero-icon {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
  }

  .home-title {
    font-size: 2.5rem;
    font-weight: 800;
    margin-bottom: 1rem;
  }

  .home-subtitle {
    color: var(--text-secondary);
    font-size: 1.15rem;
    max-width: 600px;
    margin: 0 auto 2rem auto;
    line-height: 1.6;
  }

  .home-features {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 2.5rem;
  }

  .feature-pill {
    background-color: var(--bg-primary);
    border: 1px solid var(--border);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  /* CATEGORIES PAGE */
  .section-title {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
  }

  .section-subtitle {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }

  .categories-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
  }

  .category-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    padding: 1.75rem;
    border-radius: 16px;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .category-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .category-icon {
    font-size: 2.5rem;
  }

  .high-score-badge {
    background-color: var(--bg-primary);
    color: var(--accent);
    padding: 0.35rem 0.75rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 700;
    border: 1px solid var(--border);
  }

  .category-title {
    font-size: 1.35rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  .category-desc {
    color: var(--text-secondary);
    font-size: 0.95rem;
    line-height: 1.5;
    margin-bottom: 1.5rem;
  }

  .category-footer {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .total-q {
    font-size: 0.85rem;
    color: var(--text-secondary);
  }

  /* QUIZ PAGE */
  .quiz-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 2rem;
    box-shadow: var(--shadow);
  }

  .quiz-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .category-badge {
    background-color: var(--bg-primary);
    padding: 0.4rem 0.8rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-right: 1rem;
    border: 1px solid var(--border);
  }

  .question-count {
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  .timer-badge {
    background-color: var(--bg-primary);
    border: 1px solid var(--border);
    padding: 0.5rem 1rem;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1.1rem;
  }

  .timer-badge.warning {
    color: var(--wrong);
    border-color: var(--wrong);
    animation: pulse 1s infinite;
  }

  .progress-bar-container {
    height: 8px;
    background-color: var(--bg-primary);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 2rem;
  }

  .progress-bar-fill {
    height: 100%;
    background-color: var(--accent);
    transition: width 0.3s ease;
  }

  .question-type-pill {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0.75rem;
  }

  .question-text {
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.4;
    margin-bottom: 1.5rem;
  }

  .options-grid {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin-bottom: 1.5rem;
  }

  .option-card {
    display: flex;
    align-items: center;
    padding: 1rem 1.25rem;
    border: 2px solid var(--border);
    border-radius: 12px;
    cursor: pointer;
    background-color: var(--bg-card);
  }

  .option-card:hover:not(.correct-option):not(.wrong-option) {
    border-color: var(--accent);
  }

  .option-card input {
    margin-right: 1rem;
    accent-color: var(--accent);
    width: 18px;
    height: 18px;
  }

  .option-card.selected {
    border-color: var(--accent);
    background-color: var(--bg-primary);
  }

  .option-card.correct-option {
    border-color: var(--correct);
    background-color: var(--correct-bg);
    color: var(--correct);
    font-weight: 600;
  }

  .option-card.wrong-option {
    border-color: var(--wrong);
    background-color: var(--wrong-bg);
    color: var(--wrong);
    font-weight: 600;
  }

  .boolean-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .bool-card {
    justify-content: center;
    font-size: 1.1rem;
    font-weight: 600;
    padding: 1.5rem;
  }

  .blank-input-container {
    margin-bottom: 1.5rem;
  }

  .text-input {
    width: 100%;
    padding: 1rem 1.25rem;
    border-radius: 12px;
    border: 2px solid var(--border);
    background-color: var(--bg-primary);
    color: var(--text-primary);
    font-size: 1.1rem;
    outline: none;
  }

  .text-input:focus {
    border-color: var(--accent);
  }

  .text-input.input-correct {
    border-color: var(--correct);
    background-color: var(--correct-bg);
  }

  .text-input.input-wrong {
    border-color: var(--wrong);
    background-color: var(--wrong-bg);
  }

  .text-answer-hint {
    margin-top: 0.5rem;
    color: var(--correct);
    font-size: 0.95rem;
  }

  .feedback-banner {
    padding: 1.25rem;
    border-radius: 12px;
    margin-bottom: 1.5rem;
  }

  .banner-correct {
    background-color: var(--correct-bg);
    border: 1px solid var(--correct);
  }

  .banner-wrong {
    background-color: var(--wrong-bg);
    border: 1px solid var(--wrong);
  }

  .feedback-title {
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 0.35rem;
  }

  .feedback-explanation {
    font-size: 0.95rem;
    color: var(--text-primary);
    line-height: 1.5;
  }

  .quiz-actions {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
  }

  /* RESULT PAGE */
  .result-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 2.5rem 2rem;
    box-shadow: var(--shadow);
    text-align: center;
  }

  .badge-badge {
    background-color: var(--bg-primary);
    border: 1px solid var(--border);
    padding: 0.5rem 1.25rem;
    border-radius: 20px;
    font-size: 1rem;
    font-weight: 700;
    display: inline-block;
    margin-bottom: 1rem;
  }

  .result-title {
    font-size: 2.2rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
  }

  .result-score {
    font-size: 1.2rem;
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }

  .result-score span {
    color: var(--accent);
    font-weight: 800;
    font-size: 1.6rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 1rem;
    margin-bottom: 2.5rem;
  }

  .stat-box {
    background-color: var(--bg-primary);
    border: 1px solid var(--border);
    padding: 1.25rem;
    border-radius: 14px;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .stat-label {
    font-size: 0.85rem;
    color: var(--text-secondary);
  }

  .stat-value {
    font-size: 1.6rem;
    font-weight: 800;
  }

  .stat-value.primary { color: var(--accent); }
  .stat-value.correct { color: var(--correct); }
  .stat-value.wrong { color: var(--wrong); }
  .stat-value.warning-stat { color: #f59e0b; }

  .review-section {
    text-align: left;
    margin-bottom: 2rem;
  }

  .review-section h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }

  .review-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-height: 350px;
    overflow-y: auto;
    padding-right: 0.5rem;
  }

  .review-item {
    padding: 1rem;
    border-radius: 12px;
    border: 1px solid var(--border);
    background-color: var(--bg-primary);
  }

  .review-item-header {
    display: flex;
    justify-content: space-between;
    font-weight: 700;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
  }

  .review-ans-text, .review-correct-text, .review-explanation {
    font-size: 0.85rem;
    margin-top: 0.25rem;
    color: var(--text-secondary);
  }

  .review-explanation {
    font-style: italic;
    margin-top: 0.5rem;
  }

  .result-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }

  /* LOADER OVERLAY */
  .loader-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 100;
    color: white;
  }

  .spinner {
    width: 48px;
    height: 48px;
    border: 5px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 0.8s ease-in-out infinite;
    margin-bottom: 1rem;
  }

  /* ANIMATIONS */
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* RESPONSIVE DESIGN */
  @media (max-width: 640px) {
    .content-container {
      padding: 0 1rem;
      margin: 1rem auto;
    }

    .home-title {
      font-size: 1.8rem;
    }

    .quiz-card, .home-card, .result-card {
      padding: 1.5rem;
    }

    .boolean-grid {
      grid-template-columns: 1fr;
    }

    .quiz-actions {
      flex-direction: column-reverse;
    }

    .result-actions {
      flex-direction: column;
    }

    .primary-btn, .secondary-btn {
      width: 100%;
    }
  }
`;