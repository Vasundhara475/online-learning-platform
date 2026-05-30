const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Course = require('../models/Course');
const User = require('../models/User');

const sampleCourses = [
  {
    title: "Complete React Developer 2024",
    description: "Master React 18, hooks, context, Redux Toolkit, and build 5 real-world projects. Perfect for beginners and intermediate developers.",
    instructor: "Sarah Johnson",
    category: "Web Development",
    level: "Beginner",
    duration: 42,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    tags: ["react", "javascript", "frontend", "hooks", "redux"],
    skills: ["React", "JavaScript", "CSS", "Redux"],
    rating: 4.8,
    studentsEnrolled: 12450,
    lessons: [
      { title: "Introduction to React", duration: 15, order: 1 },
      { title: "JSX and Components", duration: 25, order: 2 },
      { title: "State and Props", duration: 30, order: 3 },
      { title: "useEffect Hook", duration: 20, order: 4 },
      { title: "Building a Todo App", duration: 45, order: 5 }
    ]
  },
  {
    title: "Node.js & Express: The Complete Guide",
    description: "Build scalable REST APIs with Node.js, Express, MongoDB. Includes authentication, file uploads, and deployment.",
    instructor: "Michael Chen",
    category: "Backend Development",
    level: "Intermediate",
    duration: 38,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
    tags: ["nodejs", "express", "backend", "api", "mongodb"],
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    rating: 4.7,
    studentsEnrolled: 9800,
    lessons: [
      { title: "Node.js Fundamentals", duration: 20, order: 1 },
      { title: "Express Framework", duration: 30, order: 2 },
      { title: "REST API Design", duration: 35, order: 3 },
      { title: "MongoDB Integration", duration: 25, order: 4 },
      { title: "JWT Authentication", duration: 40, order: 5 }
    ]
  },
  {
    title: "Python for Data Science & ML",
    description: "From Python basics to Machine Learning with Pandas, NumPy, Scikit-learn, and TensorFlow. Build real AI projects.",
    instructor: "Dr. Priya Sharma",
    category: "Data Science",
    level: "Beginner",
    duration: 55,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
    tags: ["python", "machine-learning", "data-science", "tensorflow", "pandas"],
    skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow"],
    rating: 4.9,
    studentsEnrolled: 23100,
    lessons: [
      { title: "Python Basics", duration: 30, order: 1 },
      { title: "NumPy & Pandas", duration: 45, order: 2 },
      { title: "Data Visualization", duration: 35, order: 3 },
      { title: "Machine Learning Intro", duration: 50, order: 4 },
      { title: "Building a Classifier", duration: 60, order: 5 }
    ]
  },
  {
    title: "UI/UX Design Masterclass",
    description: "Design beautiful user interfaces with Figma. Learn design principles, prototyping, and user research.",
    instructor: "Emma Rodriguez",
    category: "Design",
    level: "Beginner",
    duration: 28,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    tags: ["design", "figma", "ux", "ui", "prototype"],
    skills: ["UI Design", "UX Research", "Figma", "Prototyping"],
    rating: 4.6,
    studentsEnrolled: 7650,
    lessons: [
      { title: "Design Principles", duration: 25, order: 1 },
      { title: "Figma Basics", duration: 30, order: 2 },
      { title: "Color Theory", duration: 20, order: 3 },
      { title: "Prototyping", duration: 35, order: 4 },
      { title: "User Testing", duration: 25, order: 5 }
    ]
  },
  {
    title: "AWS Cloud Practitioner Bootcamp",
    description: "Pass the AWS Cloud Practitioner exam. Covers EC2, S3, Lambda, RDS, and core cloud concepts.",
    instructor: "James Wright",
    category: "Cloud Computing",
    level: "Beginner",
    duration: 20,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
    tags: ["aws", "cloud", "devops", "ec2", "s3"],
    skills: ["AWS", "Cloud Computing", "DevOps", "Infrastructure"],
    rating: 4.7,
    studentsEnrolled: 15300,
    lessons: [
      { title: "Cloud Fundamentals", duration: 20, order: 1 },
      { title: "AWS Core Services", duration: 35, order: 2 },
      { title: "Storage & Databases", duration: 30, order: 3 },
      { title: "Security in AWS", duration: 25, order: 4 },
      { title: "Exam Prep", duration: 45, order: 5 }
    ]
  },
  {
    title: "Full Stack MERN Development",
    description: "Build 3 complete MERN apps. MongoDB, Express, React, Node.js — everything you need for a full-stack job.",
    instructor: "Alex Kumar",
    category: "Web Development",
    level: "Advanced",
    duration: 60,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400",
    tags: ["mern", "fullstack", "react", "nodejs", "mongodb"],
    skills: ["React", "Node.js", "MongoDB", "Express", "Full Stack"],
    rating: 4.8,
    studentsEnrolled: 11200,
    lessons: [
      { title: "MERN Overview", duration: 20, order: 1 },
      { title: "React Frontend", duration: 50, order: 2 },
      { title: "Express API", duration: 45, order: 3 },
      { title: "MongoDB Models", duration: 35, order: 4 },
      { title: "Deployment", duration: 40, order: 5 }
    ]
  },
  {
    title: "TypeScript Deep Dive",
    description: "Master TypeScript for large-scale applications. Types, generics, decorators, and integration with React.",
    instructor: "Lisa Park",
    category: "Web Development",
    level: "Intermediate",
    duration: 25,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1607706189992-eae578626c86?w=400",
    tags: ["typescript", "javascript", "frontend", "types"],
    skills: ["TypeScript", "JavaScript", "React"],
    rating: 4.7,
    studentsEnrolled: 8400,
    lessons: [
      { title: "TypeScript Basics", duration: 30, order: 1 },
      { title: "Interfaces & Types", duration: 25, order: 2 },
      { title: "Generics", duration: 30, order: 3 },
      { title: "TypeScript + React", duration: 35, order: 4 },
      { title: "Real Project", duration: 45, order: 5 }
    ]
  },
  {
    title: "Docker & Kubernetes for Developers",
    description: "Containerize your apps with Docker and orchestrate with Kubernetes. CI/CD pipelines and production deployment.",
    instructor: "Tom Anderson",
    category: "DevOps",
    level: "Intermediate",
    duration: 32,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400",
    tags: ["docker", "kubernetes", "devops", "ci-cd", "containers"],
    skills: ["Docker", "Kubernetes", "DevOps", "CI/CD"],
    rating: 4.6,
    studentsEnrolled: 6700,
    lessons: [
      { title: "Docker Basics", duration: 30, order: 1 },
      { title: "Dockerfile & Images", duration: 25, order: 2 },
      { title: "Docker Compose", duration: 30, order: 3 },
      { title: "Kubernetes Intro", duration: 40, order: 4 },
      { title: "Production Deploy", duration: 45, order: 5 }
    ]
  },
  {
    title: "GraphQL API Development",
    description: "Build powerful GraphQL APIs with Node.js, Apollo Server, and integrate with React Apollo Client.",
    instructor: "Nina Patel",
    category: "Backend Development",
    level: "Advanced",
    duration: 22,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
    tags: ["graphql", "api", "apollo", "nodejs", "backend"],
    skills: ["GraphQL", "Apollo", "Node.js", "API Design"],
    rating: 4.5,
    studentsEnrolled: 4200,
    lessons: [
      { title: "GraphQL Fundamentals", duration: 25, order: 1 },
      { title: "Schema Design", duration: 30, order: 2 },
      { title: "Resolvers", duration: 35, order: 3 },
      { title: "Apollo Client", duration: 30, order: 4 },
      { title: "Authentication", duration: 40, order: 5 }
    ]
  },
  {
    title: "iOS App Development with Swift",
    description: "Build native iOS apps with SwiftUI. From zero to App Store. Includes ARKit and Core ML integration.",
    instructor: "David Lee",
    category: "Mobile Development",
    level: "Intermediate",
    duration: 48,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    tags: ["swift", "ios", "swiftui", "mobile", "apple"],
    skills: ["Swift", "SwiftUI", "iOS", "Mobile Development"],
    rating: 4.7,
    studentsEnrolled: 9100,
    lessons: [
      { title: "Swift Basics", duration: 35, order: 1 },
      { title: "SwiftUI Fundamentals", duration: 40, order: 2 },
      { title: "Navigation", duration: 25, order: 3 },
      { title: "Networking", duration: 30, order: 4 },
      { title: "App Store Deploy", duration: 20, order: 5 }
    ]
  },
  {
    title: "SQL & Database Design",
    description: "Master SQL from scratch. Database design, normalization, complex queries, stored procedures, and PostgreSQL.",
    instructor: "Robert Kim",
    category: "Data Science",
    level: "Beginner",
    duration: 18,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400",
    tags: ["sql", "database", "postgresql", "mysql", "data"],
    skills: ["SQL", "Database Design", "PostgreSQL", "Data Modeling"],
    rating: 4.6,
    studentsEnrolled: 14800,
    lessons: [
      { title: "SQL Basics", duration: 20, order: 1 },
      { title: "JOINs & Subqueries", duration: 30, order: 2 },
      { title: "Database Design", duration: 25, order: 3 },
      { title: "Stored Procedures", duration: 20, order: 4 },
      { title: "Performance Tuning", duration: 25, order: 5 }
    ]
  },
  {
    title: "React Native: Build Mobile Apps",
    description: "Create cross-platform iOS and Android apps using React Native and Expo. Redux, navigation, and camera APIs.",
    instructor: "Maria Santos",
    category: "Mobile Development",
    level: "Intermediate",
    duration: 36,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    tags: ["react-native", "mobile", "expo", "ios", "android"],
    skills: ["React Native", "Expo", "Mobile Development", "JavaScript"],
    rating: 4.5,
    studentsEnrolled: 7300,
    lessons: [
      { title: "Expo & RN Setup", duration: 20, order: 1 },
      { title: "Core Components", duration: 30, order: 2 },
      { title: "Navigation", duration: 25, order: 3 },
      { title: "State Management", duration: 35, order: 4 },
      { title: "Publishing App", duration: 20, order: 5 }
    ]
  },
  {
    title: "Cybersecurity Fundamentals",
    description: "Learn ethical hacking, penetration testing, network security, and get ready for CompTIA Security+ exam.",
    instructor: "Chris Evans",
    category: "Cybersecurity",
    level: "Beginner",
    duration: 30,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
    tags: ["security", "cybersecurity", "hacking", "network", "linux"],
    skills: ["Cybersecurity", "Network Security", "Linux", "Ethical Hacking"],
    rating: 4.8,
    studentsEnrolled: 18600,
    lessons: [
      { title: "Security Basics", duration: 25, order: 1 },
      { title: "Network Security", duration: 35, order: 2 },
      { title: "Ethical Hacking", duration: 40, order: 3 },
      { title: "Web App Security", duration: 30, order: 4 },
      { title: "Incident Response", duration: 25, order: 5 }
    ]
  },
  {
    title: "Vue.js 3 Complete Course",
    description: "Master Vue 3 with Composition API, Pinia state management, Vue Router, and build a full e-commerce app.",
    instructor: "Sophie Martin",
    category: "Web Development",
    level: "Intermediate",
    duration: 30,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400",
    tags: ["vue", "vuejs", "frontend", "javascript", "pinia"],
    skills: ["Vue.js", "JavaScript", "Pinia", "Frontend"],
    rating: 4.6,
    studentsEnrolled: 6200,
    lessons: [
      { title: "Vue 3 Basics", duration: 25, order: 1 },
      { title: "Composition API", duration: 35, order: 2 },
      { title: "Vue Router", duration: 20, order: 3 },
      { title: "Pinia State", duration: 30, order: 4 },
      { title: "Full App Build", duration: 50, order: 5 }
    ]
  },
  {
    title: "Git & GitHub Mastery",
    description: "Master version control with Git and GitHub. Branching, merging, pull requests, GitHub Actions CI/CD.",
    instructor: "Kevin O'Brien",
    category: "DevOps",
    level: "Beginner",
    duration: 10,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=400",
    tags: ["git", "github", "version-control", "devops", "ci-cd"],
    skills: ["Git", "GitHub", "Version Control", "CI/CD"],
    rating: 4.9,
    studentsEnrolled: 31500,
    lessons: [
      { title: "Git Basics", duration: 20, order: 1 },
      { title: "Branching & Merging", duration: 25, order: 2 },
      { title: "GitHub Workflow", duration: 20, order: 3 },
      { title: "Pull Requests", duration: 15, order: 4 },
      { title: "GitHub Actions", duration: 30, order: 5 }
    ]
  },
  {
    title: "Next.js 14 Full Stack",
    description: "Build production apps with Next.js 14 App Router, Server Components, Prisma ORM, and Vercel deployment.",
    instructor: "Aisha Williams",
    category: "Web Development",
    level: "Advanced",
    duration: 40,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    tags: ["nextjs", "react", "fullstack", "typescript", "prisma"],
    skills: ["Next.js", "React", "TypeScript", "Prisma", "Full Stack"],
    rating: 4.8,
    studentsEnrolled: 13700,
    lessons: [
      { title: "Next.js Intro", duration: 20, order: 1 },
      { title: "App Router", duration: 35, order: 2 },
      { title: "Server Components", duration: 30, order: 3 },
      { title: "Database with Prisma", duration: 40, order: 4 },
      { title: "Deploy to Vercel", duration: 25, order: 5 }
    ]
  },
  {
    title: "Deep Learning with PyTorch",
    description: "Build neural networks, CNNs, RNNs, and Transformers with PyTorch. Includes computer vision projects.",
    instructor: "Dr. Rajesh Gupta",
    category: "Data Science",
    level: "Advanced",
    duration: 52,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400",
    tags: ["pytorch", "deep-learning", "neural-networks", "ai", "python"],
    skills: ["PyTorch", "Deep Learning", "Python", "Neural Networks", "AI"],
    rating: 4.8,
    studentsEnrolled: 8900,
    lessons: [
      { title: "PyTorch Basics", duration: 35, order: 1 },
      { title: "Neural Networks", duration: 45, order: 2 },
      { title: "Convolutional Nets", duration: 50, order: 3 },
      { title: "Transfer Learning", duration: 40, order: 4 },
      { title: "NLP with Transformers", duration: 55, order: 5 }
    ]
  },
  {
    title: "Tailwind CSS Crash Course",
    description: "Style modern UIs faster with Tailwind CSS. Dark mode, animations, responsive design, and component library.",
    instructor: "Yuki Tanaka",
    category: "Design",
    level: "Beginner",
    duration: 8,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    tags: ["tailwind", "css", "design", "frontend", "responsive"],
    skills: ["Tailwind CSS", "CSS", "Responsive Design", "UI Design"],
    rating: 4.7,
    studentsEnrolled: 22100,
    lessons: [
      { title: "Tailwind Basics", duration: 15, order: 1 },
      { title: "Flexbox & Grid", duration: 20, order: 2 },
      { title: "Dark Mode", duration: 15, order: 3 },
      { title: "Animations", duration: 20, order: 4 },
      { title: "Component Design", duration: 25, order: 5 }
    ]
  },
  {
    title: "System Design Interview Prep",
    description: "Ace system design interviews. Design Twitter, Netflix, Uber. Covers scalability, CAP theorem, microservices.",
    instructor: "Arjun Mehta",
    category: "Backend Development",
    level: "Advanced",
    duration: 15,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
    tags: ["system-design", "architecture", "scalability", "microservices", "backend"],
    skills: ["System Design", "Architecture", "Scalability", "Microservices"],
    rating: 4.9,
    studentsEnrolled: 19800,
    lessons: [
      { title: "Scaling Basics", duration: 30, order: 1 },
      { title: "Database Sharding", duration: 25, order: 2 },
      { title: "Design Twitter", duration: 40, order: 3 },
      { title: "Design Netflix", duration: 40, order: 4 },
      { title: "Design Uber", duration: 35, order: 5 }
    ]
  },
  {
    title: "Blockchain & Web3 Development",
    description: "Build dApps with Solidity, Hardhat, and Ethers.js. Deploy smart contracts on Ethereum and create NFT projects.",
    instructor: "Leo Nakamoto",
    category: "Web Development",
    level: "Advanced",
    duration: 35,
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
    tags: ["blockchain", "web3", "solidity", "ethereum", "nft"],
    skills: ["Solidity", "Web3", "Blockchain", "Smart Contracts", "Ethereum"],
    rating: 4.5,
    studentsEnrolled: 5400,
    lessons: [
      { title: "Blockchain Basics", duration: 25, order: 1 },
      { title: "Solidity Intro", duration: 35, order: 2 },
      { title: "Smart Contracts", duration: 40, order: 3 },
      { title: "Web3.js & Ethers.js", duration: 30, order: 4 },
      { title: "NFT Project", duration: 45, order: 5 }
    ]
  }
];

const sampleUsers = [
  {
    name: "Demo Student",
    email: "demo@learnify.com",
    password: "demo1234",
    interests: ["Web Development", "Data Science"],
    skills: ["JavaScript", "HTML", "CSS"]
  },
  {
    name: "Alice Dev",
    email: "alice@learnify.com",
    password: "alice1234",
    interests: ["Backend Development", "DevOps"],
    skills: ["Python", "Linux", "Docker"]
  },
  {
    name: "Bob Designer",
    email: "bob@learnify.com",
    password: "bob12345",
    interests: ["Design", "Web Development"],
    skills: ["Figma", "CSS", "Photoshop"]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Seed courses
    await Course.insertMany(sampleCourses);
    console.log(`📚 Seeded ${sampleCourses.length} courses`);

    // Seed users — use new User() + save() so the pre('save') hook
    // hashes the password exactly once. Do NOT manually bcrypt.hash()
    // here, otherwise the password gets double-hashed and login breaks.
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
    }
    console.log(`👥 Seeded ${sampleUsers.length} demo users`);
    console.log('\n🎉 Database seeded successfully!');
    console.log('📧 Demo login: demo@learnify.com / demo1234');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seedDatabase();