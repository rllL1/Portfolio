import { NextResponse } from "next/server";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Ron's portfolio context data
const portfolioContext = `
Ron Hezykiel Arbois is a Full Stack Developer and Vibe Coding Specialist with expertise in:

SKILLS:
- Programming Languages: C#, JavaScript, TypeScript, PHP, HTML5, CSS3
- Frameworks & Libraries: React, Next.js, Node.js, Express, Laravel, Bootstrap, Tailwind CSS
- Databases: MySQL, MSSQL
- Design Tools: Figma, Illustrator, Photoshop

EXPERIENCE:
- Vibe Coding Specialist at Creative Digital Studio (2024 - Present)
  Creating modern, aesthetic web experiences with cutting-edge technologies and design patterns.
  
- Frontend Developer at Web Solutions Agency (2023 - 2024)
  Building responsive and interactive user interfaces using React, Next.js, and modern CSS frameworks.

EDUCATION:
- Computer Science at St. Dominic Savio College (2025 - 2026)
  Studying computer science fundamentals, web development, and software engineering.

PROJECTS:
1. Online Enrollment System - PHP, MySQL, Bootstrap
   Comprehensive student enrollment platform with course registration and management features.

2. Library Management System - PHP, MySQL, JavaScript
   Complete library solution for book cataloging and borrowing management.

3. Automated Generated Docs Report - Next.js, Supabase, TypeScript
   Automated document generation system with real-time data integration.

CONTACT:
- Email: arboisron2@gmail.com
- GitHub: https://github.com/rllL1
- LinkedIn: https://www.linkedin.com/in/ron-hezykiel-arbois-5297b9297/

Ron specializes in building scalable, performant, and beautiful web applications with clean code and innovative solutions.
`;

// Simple AI response logic (rule-based chatbot)
function generateResponse(userMessage: string, history: Message[]): string {
  const lowerMessage = userMessage.toLowerCase();

  // Greeting responses
  if (
    lowerMessage.match(
      /^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/
    )
  ) {
    return "Hello! I'm Ron's AI assistant. I can tell you about his skills, experience, projects, and how to contact him. What would you like to know?";
  }

  // Skills related
  if (
    lowerMessage.includes("skill") ||
    lowerMessage.includes("technology") ||
    lowerMessage.includes("tech stack") ||
    lowerMessage.includes("programming language")
  ) {
    return `Ron has expertise in multiple technologies:

**Programming Languages:**
• C#, JavaScript, TypeScript, PHP
• HTML5, CSS3

**Frameworks & Libraries:**
• React, Next.js, Node.js, Laravel
• Tailwind CSS, Bootstrap

**Databases:**
• MySQL, MSSQL

**Design Tools:**
• Figma, Illustrator, Photoshop

He specializes in full-stack development with a focus on modern web technologies!`;
  }

  // Experience related
  if (
    lowerMessage.includes("experience") ||
    lowerMessage.includes("work") ||
    lowerMessage.includes("job") ||
    lowerMessage.includes("career")
  ) {
    return `Ron has valuable experience in web development:

🎨 **Current Role:**
Vibe Coding Specialist at Creative Digital Studio (2024 - Present)
- Creating modern, aesthetic web experiences
- Using cutting-edge technologies and design patterns

💻 **Previous Role:**
Frontend Developer at Web Solutions Agency (2023 - 2024)
- Built responsive user interfaces
- Worked with React, Next.js, and modern CSS frameworks

He's passionate about crafting exceptional digital experiences!`;
  }

  // Projects related
  if (
    lowerMessage.includes("project") ||
    lowerMessage.includes("portfolio") ||
    lowerMessage.includes("work sample")
  ) {
    return `Ron has built several impressive projects:

📚 **Online Enrollment System**
Tech: PHP, MySQL, Bootstrap
A comprehensive student enrollment platform with course registration and management features.

📖 **Library Management System**
Tech: PHP, MySQL, JavaScript
Complete library solution for book cataloging, borrowing management, and tracking.

📄 **Automated Generated Docs Report**
Tech: Next.js, Supabase, TypeScript
Automated document generation system with real-time data integration and export capabilities.

Check out his portfolio for more details!`;
  }

  // Education related
  if (
    lowerMessage.includes("education") ||
    lowerMessage.includes("study") ||
    lowerMessage.includes("school") ||
    lowerMessage.includes("college") ||
    lowerMessage.includes("university")
  ) {
    return `Ron is currently pursuing his education in:

🎓 **Computer Science**
St. Dominic Savio College (2025 - 2026)

He's studying computer science fundamentals, web development, and software engineering to strengthen his technical foundation!`;
  }

  // Contact related
  if (
    lowerMessage.includes("contact") ||
    lowerMessage.includes("email") ||
    lowerMessage.includes("reach") ||
    lowerMessage.includes("hire") ||
    lowerMessage.includes("github") ||
    lowerMessage.includes("linkedin")
  ) {
    return `You can reach Ron through:

📧 **Email:** arboisron2@gmail.com
💼 **LinkedIn:** linkedin.com/in/ron-hezykiel-arbois-5297b9297/
💻 **GitHub:** github.com/rllL1

He's always open to discussing new projects and opportunities. Feel free to reach out!`;
  }

  // About/Who is Ron
  if (
    lowerMessage.includes("who are you") ||
    lowerMessage.includes("who is ron") ||
    lowerMessage.includes("about ron") ||
    lowerMessage.includes("tell me about")
  ) {
    return `Ron Hezykiel Arbois is a passionate Full Stack Developer and Vibe Coding Specialist! 

He specializes in:
✨ Building scalable and performant web applications
🎨 Creating beautiful, modern user experiences
💻 Using cutting-edge technologies like React, Next.js, and TypeScript
🚀 Delivering clean code and innovative solutions

With experience in both frontend and backend development, Ron crafts exceptional digital experiences. He's currently working as a Vibe Coding Specialist and pursuing Computer Science education.

Would you like to know more about his skills, projects, or experience?`;
  }

  // React/Next.js specific
  if (
    lowerMessage.includes("react") ||
    lowerMessage.includes("next") ||
    lowerMessage.includes("nextjs")
  ) {
    return `Yes! Ron is proficient in React and Next.js. 

He uses them to build:
• Modern, responsive web applications
• Server-side rendered pages for better SEO
• Dynamic and interactive user interfaces
• Scalable and performant solutions

In fact, this very portfolio is built with Next.js, TypeScript, and Tailwind CSS! Would you like to know about other technologies he uses?`;
  }

  // PHP/Laravel
  if (lowerMessage.includes("php") || lowerMessage.includes("laravel")) {
    return `Ron has strong expertise in PHP and Laravel! 

He's used them to build:
• Online Enrollment Systems
• Library Management Systems
• Backend APIs and server-side logic
• Database-driven applications

He combines PHP/Laravel for backend with modern frontend frameworks for full-stack solutions.`;
  }

  // Database
  if (
    lowerMessage.includes("database") ||
    lowerMessage.includes("mysql") ||
    lowerMessage.includes("sql")
  ) {
    return `Ron is experienced with database management! 

He works with:
• **MySQL** - Relational database management
• **MSSQL** - Microsoft SQL Server
• **Supabase** - Modern backend-as-a-service

He's built several database-driven applications including enrollment systems and library management platforms.`;
  }

  // Availability/Hire
  if (
    lowerMessage.includes("available") ||
    lowerMessage.includes("looking for") ||
    lowerMessage.includes("open to")
  ) {
    return `Ron is currently open to new opportunities and projects! 

He's available for:
• Full-time positions
• Freelance projects
• Collaborative opportunities
• Consulting work

Feel free to reach out via email at arboisron2@gmail.com or connect on LinkedIn. He'd love to discuss how he can help with your project!`;
  }

  // Thanks
  if (
    lowerMessage.includes("thank") ||
    lowerMessage.includes("thanks") ||
    lowerMessage.includes("appreciate")
  ) {
    return "You're welcome! If you have any more questions about Ron's skills, experience, or projects, feel free to ask. Happy to help! 😊";
  }

  // Goodbye
  if (
    lowerMessage.match(/^(bye|goodbye|see you|take care|later)/) ||
    lowerMessage.includes("have a good")
  ) {
    return "Goodbye! Thanks for your interest in Ron's portfolio. Feel free to come back anytime if you have more questions. Have a great day! 👋";
  }

  // Default response
  return `I can help you learn more about Ron! I can tell you about:

• 💻 His technical skills and expertise
• 📊 Work experience and career journey
• 🚀 Projects he's built
• 🎓 Education background
• 📧 How to contact him

What would you like to know?`;
}

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid message" },
        { status: 400 }
      );
    }

    // Generate response using simple rule-based logic
    const responseMessage = generateResponse(message, history || []);

    return NextResponse.json({ message: responseMessage });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}
