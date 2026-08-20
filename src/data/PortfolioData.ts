import { Education, Certification, Project, Internship } from "../types";

// Projects
export const projects: Project[] = [
  {
    title: "PromptForge AI",
    description:
      "An enterprise-grade multi-agent data and knowledge intelligence platform that unifies structured PostgreSQL data and unstructured documents. It combines intelligent query routing, Text-to-SQL, RAG, predictive ML, hybrid reasoning, and a self-correcting critic agent.",
    image: "img/promptforge.png",
    github: "https://github.com/mehulchavan11/PromptForge-AI",
    live: "https://promptforge-ai-rgheedgmd4aw9yrpamlgte.streamlit.app/",
    technologies: [
      "Python",
      "Streamlit",
      "Gemini 2.5 Flash",
      "PostgreSQL",
      "ChromaDB",
      "Scikit-Learn",
      "Pandas",
      "RAG",
      "Multi-Agent AI",
    ],
    category: "AI",
  },
  {
    title: "PrepWise AI",
    description:
      "An AI-powered placement preparation platform that brings resume analysis, mock interviews, DSA practice, aptitude preparation, and company-specific interview preparation together in one platform.",
    image: "img/prepwise.png",
    github: "https://github.com/mehulchavan11/prepwiseAI",
    live: "https://prepwise-ai-livid.vercel.app/",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Clerk",
    ],
    category: "Full Stack",
  },
  {
    title: "Customer Shopping Analysis",
    description:
      "An end-to-end data analytics solution that transforms customer shopping data into actionable business insights through Python-based EDA, PostgreSQL analysis, SQL business queries, and an interactive Power BI dashboard.",
    image: "img/customer-shopping-analysis.png",
    github: "https://github.com/mehulchavan11/customer-shopping-analysis",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "PostgreSQL",
      "SQL",
      "Power BI",
      "EDA",
      "Git",
      "GitHub",
    ],
    category: "Data Analytics",
  },
  {
    title: "Smart Data Analyzer",
    description:
      "A Python desktop analytics application for importing CSV and Excel datasets, performing dynamic group-by analysis and aggregations, generating charts, and exporting analytical reports through an intuitive graphical interface.",
    image: "img/smart-data-analyzer.png",
    github: "https://github.com/mehulchavan11/Smart-Data-Analyzer",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "CustomTkinter",
      "OpenPyXL",
    ],
    category: "Data Analytics",
  },
  {
    title: "Sentiment Analysis for E-Commerce Product Reviews",
    description:
      "An NLP-based Flask application that collects Flipkart reviews using Playwright, analyzes customer sentiment with VADER, predicts star ratings from sentiment scores, and visualizes sentiment and rating patterns.",
    image: "img/sentiment-analysis.png",
    github:
      "https://github.com/mehulchavan11/Sentiment-Analysis-for-E-Commerce-Product-Reviews",
    technologies: [
      "Python",
      "Playwright",
      "Pandas",
      "NumPy",
      "NLTK VADER",
      "Flask",
      "Plotly",
      "Matplotlib",
      "WordCloud",
    ],
    category: "ML",
  },
  {
    title: "Real-Time Posture Corrector",
    description:
      "A privacy-focused computer vision application that uses MediaPipe Pose Estimation and OpenCV to track body landmarks in real time and detect prolonged slouching through timer-based posture alerts.",
    image: "img/posture-corrector.png",
    github: "https://github.com/mehulchavan11/Real-Time-Posture-Corrector",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Computer Vision",
      "Pose Estimation",
    ],
    category: "ML",
  },
];

// Education
export const education: Education[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "DKTE's Textile & Engineering Institute, Ichalkaranji",
    duration: "2022 - 2026",
    description: "CGPA: 7.23/10",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Jaysingpur College, Jaysingpur",
    duration: "2022",
    description: "Percentage: 62.17%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Laxmi Narayan Malu High School, Jaysingpur",
    duration: "2020",
    description: "Percentage: 92.20%",
  },
];

// Certifications
export const certifications: Certification[] = [
  {
    name: "Retrieval Augmented Generation (RAG)",
    issuer: "DeepLearning.AI",
    date: "2026-08-16",
    image: "img/rag.png",
    url: "https://www.deeplearning.ai/certificates/a9f96a25-0442-413c-a7e0-0dc715d18eb1",
  },
  {
    name: "Machine Learning in Production",
    issuer: "DeepLearning.AI",
    date: "2026-08-09",
    image: "img/ml-production.png",
    url: "https://www.deeplearning.ai/certificates/b5f1d21d-80ce-4ec8-a1c8-1eb49141aae4",
  },
  {
    name: "Agentic AI",
    issuer: "DeepLearning.AI",
    date: "2026-08-04",
    image: "img/agentic-ai.png",
    url: "https://www.deeplearning.ai/certificates/c03f21ec-8128-458f-ac4f-6d608a02d873",
  },
  {
    name: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI",
    date: "2026-07-23",
    image: "img/generative-ai-llm.png",
    url: "https://www.deeplearning.ai/certificates/771324ae-a7ae-40f7-a58d-fcb3626f289e",
  },
  {
    name: "AI Python for Beginners",
    issuer: "DeepLearning.AI",
    date: "2026-07-23",
    image: "img/ai-python.png",
    url: "https://www.deeplearning.ai/certificates/0e97aef7-6adc-4e54-bea4-e58828405e78",
  },
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "2026-01-18",
    image: "img/data-analytics-essentials.png",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "2025-10-29",
    image: "img/oci-foundations.png",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    date: "2025-04-27",
    image: "img/aws-cloud-foundations.png",
    url: "https://www.credly.com/go/0LSxRwRV",
  },
  {
    name: "Database Programming with SQL",
    issuer: "Oracle Academy",
    date: "2024-12-24",
    image: "img/database-programming-sql.png",
  },
];

// Internships
export const internships: Internship[] = [
  {
    title: "RPA using Neural Flow Studio and AI",
    company: "NeuralStream Automations LLP",
    startDate: "13 January 2026",
    endDate: "13 July 2026",
    myName: "Mehul Bharat Chavan",
    certificateName: "Certificate of Internship",
    certificate: "img/neuralstream-internship.png",
    url: "documents/neuralstream-internship.pdf",
  },
];