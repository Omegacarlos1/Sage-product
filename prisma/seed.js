
require("dotenv/config");
const { createDatabaseClient } = require("../dist/services/database");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL must be set before seeding.");
}

const seedDatabaseUrl = new URL(connectionString);

if (
  seedDatabaseUrl.pathname !== "/sage_lms_dev" ||
  !["localhost", "127.0.0.1"].includes(seedDatabaseUrl.hostname) ||
  !["postgres:", "postgresql:"].includes(seedDatabaseUrl.protocol)
) {
  throw new Error("The seed command is limited to the local sage_lms_dev database.");
}

const database = createDatabaseClient(connectionString);

const roles = [
  { code: "LEARNER", name: "Learner" },
  { code: "INSTRUCTOR", name: "Instructor" },
  { code: "ADMIN", name: "Administrator" },
];

const categories = [
  "Fullstack Development",
  "Business",
  "Cloud Computing",
  "UI/UX Design",
  "Cybersecurity",
  "Frontend Development",
  "Data Analysis & Analytics",
];

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const courses = [
  {
    slug: "fullstack-development",
    title: "Fullstack Development",
    instructor: "Chimezie",
    category: "Fullstack Development",
    level: "ADVANCED",
    price: 75000,
    description:
      "This Fullstack Development course teaches students how to build server-side applications using Node.js and Express.js. Students progress from HTTP and REST fundamentals through routing, controllers, services, MongoDB, Mongoose, authentication, authorization, validation, security, testing, file uploads, Docker, and deployment. The course emphasizes practical API architecture and production-ready backend patterns.",
    objectives: [
      "Understand backend and API architecture.",
      "Build Node.js applications using npm and modern JavaScript.",
      "Create RESTful APIs with Express.js.",
      "Design MongoDB schemas using Mongoose.",
      "Implement CRUD operations.",
      "Build secure authentication using bcrypt and JWT.",
      "Implement role-based authorization.",
      "Upload files and integrate cloud storage.",
    ],
    requirements: [
      "Basic JavaScript is recommended.",
      "Basic HTTP concepts.",
      "VS Code.",
      "Git/GitHub recommended.",
      "Basic command-line knowledge.",
    ],
    sections: [
      {
        title: "Backend Fundamentals",
        summary: "Understand how server-side applications communicate with clients.",
        lessons: ["Introduction to Client-Server Architecture & REST APIs"],
      },
    ],
  },
  {
    slug: "financial-analyst-2026",
    title: "Financial Analyst Course 2026",
    instructor: "Chimezie",
    category: "Business",
    level: "BEGINNER",
    price: 0,
    description:
      "The Complete Financial Analyst Course is a practical, career-focused program designed to equip learners with the technical, analytical, and business skills required to analyze financial performance, interpret business data, and support strategic decision-making. Throughout this course, learners will develop hands-on skills in Microsoft Excel, Power BI, Google Sheets, SQL, Python, and Tableau. They will learn how to organize financial data, build financial models, analyze revenue and expenses, prepare budgets, evaluate business performance, forecast future results, and communicate financial insights through professional reports and dashboards.",
    objectives: [
      "Explain the fundamental principles of financial analysis and business performance measurement.",
      "Use Excel and Google Sheets to organize, analyze, and summarize financial data.",
      "Analyze income statements, balance sheets, and cash flow statements.",
      "Calculate financial ratios, profitability metrics, and key performance indicators.",
      "Perform budgeting, variance analysis, and financial forecasting.",
      "Build financial models for business planning and decision-making.",
      "Apply valuation fundamentals to assess business and investment opportunities.",
      "Use SQL to retrieve, filter, aggregate, and analyze financial datasets.",
      "Use Python for financial data cleaning, calculations, and analysis.",
      "Develop interactive financial dashboards and reports using Power BI and Tableau.",
    ],
    requirements: [
      "Basic computer literacy and familiarity with Windows or another desktop operating system.",
      "Basic mathematics, including percentages, ratios, averages, and simple calculations.",
      "An interest in finance, accounting, business analytics, or data analysis.",
      "Basic spreadsheet knowledge is helpful but not mandatory.",
      "No prior programming experience is required; SQL and Python will be introduced progressively.",
    ],
    sections: [
      {
        title: "Introduction to Financial Analysis",
        summary:
          "Understand the role of a financial analyst, the financial analysis process, and how organizations use financial information to make decisions.",
        lessons: ["Overview of Financial Statements & Analyst Workflow"],
      },
    ],
  },
  {
    slug: "business-analysis",
    title: "Business Analysis",
    instructor: "Bright",
    category: "Business",
    level: "BEGINNER",
    price: 85000,
    description:
      "This comprehensive Business Analyst course teaches students how to understand business problems, identify stakeholders, elicit and document requirements, model business processes, analyze data, support Agile delivery, and evaluate solutions. Students use practical BA tools and produce professional artifacts including business requirements, user stories, process models, acceptance criteria, traceability documents, dashboards, and business cases.",
    objectives: [
      "Understand the role and responsibilities of a Business Analyst.",
      "Identify and analyze stakeholders.",
      "Plan and conduct requirements elicitation.",
      "Write clear business and functional requirements.",
      "Create user stories and acceptance criteria.",
      "Model current and future business processes.",
      "Work effectively with Agile teams.",
      "Use Excel, SQL and Power BI for business analysis.",
      "Support user acceptance testing and solution evaluation.",
      "Produce a professional Business Analysis portfolio.",
    ],
    requirements: [
      "Basic computer literacy.",
      "Basic Excel helpful but not mandatory.",
      "Interest in business and technology.",
    ],
    sections: [
      {
        title: "Business Analysis Foundations",
        summary: "Understand the purpose and value of business analysis.",
        lessons: ["Foundations of Business Analysis"],
      },
    ],
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering",
    instructor: "Sage",
    category: "Cloud Computing",
    level: "ALL_LEVELS",
    price: 85000,
    description:
      "This Cloud Engineering course teaches students how modern applications are deployed and operated in cloud environments. Students learn cloud concepts, Linux, networking, AWS core services, Azure and Google Cloud concepts, Docker, Kubernetes, infrastructure as code with Terraform, CI/CD, observability, security, cost awareness, and production architecture.",
    objectives: [
      "Understand IaaS, PaaS and SaaS models.",
      "Navigate cloud regions, availability zones and shared responsibility.",
      "Manage Linux systems used in cloud environments.",
      "Design basic cloud networks.",
      "Deploy compute, storage and database services.",
      "Containerize applications with Docker.",
      "Understand Kubernetes workloads and services.",
      "Provision infrastructure with Terraform.",
      "Build CI/CD pipelines.",
      "Apply cloud security, monitoring and cost-awareness practices.",
    ],
    requirements: [
      "Basic Linux.",
      "Basic networking.",
      "Git/GitHub.",
      "Basic programming concepts recommended.",
    ],
    sections: [
      {
        title: "Cloud Fundamentals",
        summary: "Understand the core concepts behind cloud computing.",
        lessons: ["Introduction to Cloud Architecture"],
      },
    ],
  },
  {
    slug: "product-design-fundamentals",
    title: "Product Design Fundamentals",
    instructor: "Pyabia",
    category: "UI/UX Design",
    level: "INTERMEDIATE",
    price: 75000,
    description:
      "This Product Design course teaches a human-centered process for designing digital products from discovery through delivery. Students learn UX and UI principles, user research, personas, journey maps, information architecture, wireframing, Figma, design systems, responsive design, prototyping, usability testing, iteration, and developer handoff. The course produces a complete product case study suitable for a design portfolio.",
    objectives: [
      "Understand UX and UI principles.",
      "Conduct user research and synthesize findings.",
      "Create personas and problem statements.",
      "Design user flows and information architecture.",
      "Create low- and high-fidelity wireframes.",
      "Use Figma to create professional interfaces.",
      "Build reusable design systems.",
      "Create interactive prototypes.",
      "Prepare developer-ready design handoff and portfolio case studies.",
    ],
    requirements: [
      "Basic computer literacy.",
      "No previous design experience required.",
      "Interest in digital products and problem solving.",
    ],
    sections: [
      {
        title: "Product Design Foundations",
        summary: "Understand the product-design process and core principles.",
        lessons: ["What Is Product Design"],
      },
    ],
  },
  {
    slug: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    instructor: "Bright",
    category: "Cybersecurity",
    level: "INTERMEDIATE",
    price: 80000,
    description:
      "This Cybersecurity Fundamentals course introduces learners to protecting systems, networks, and data in modern environments. Students cover threat landscapes, CIA triad fundamentals, network security, identity and access management, cryptography basics, vulnerability assessment, incident response, and defensive best practices.",
    objectives: [
      "Understand core cybersecurity principles including the CIA triad and risk management.",
      "Identify common attack vectors, malware families, and social engineering techniques.",
      "Apply network security fundamentals including firewalls, VPNs, and segmentation.",
      "Configure authentication, least-privilege access, and identity controls.",
      "Understand encryption basics, hashing, and TLS/SSL in transit.",
      "Follow practical incident detection, triage, and response workflows.",
    ],
    requirements: [
      "Basic computer literacy and familiarity with operating systems.",
      "Basic networking concepts (IP addresses, DNS, HTTP/HTTPS) are helpful.",
      "Interest in security operations and risk mitigation.",
    ],
    sections: [
      {
        title: "Foundations of Digital Security",
        summary: "Understand threats, vulnerabilities, and defensive architecture.",
        lessons: ["Introduction to Cybersecurity & Threat Modeling"],
      },
    ],
  },
  {
    slug: "frontend-web-development",
    title: "Frontend Web Development",
    instructor: "Bright",
    category: "Frontend Development",
    level: "ALL_LEVELS",
    price: 75000,
    description:
      "This comprehensive Frontend Development course teaches students how to build professional web interfaces from the fundamentals of HTML and CSS through modern JavaScript and React application development. Students learn responsive design, reusable components, routing, forms, API integration, state management, accessibility, performance, testing, and deployment. Practical exercises and a final project prepare students to build portfolio-ready frontend applications.",
    objectives: [
      "Write semantic, accessible HTML5 markup.",
      "Build responsive layouts with modern CSS, Flexbox, Grid, and Tailwind CSS.",
      "Use modern ES6+ JavaScript to handle DOM events, async requests, and state.",
      "Architect reusable React components, hooks, and client-side routing.",
      "Manage forms, validation, and REST API integration cleanly.",
      "Optimize frontend performance, loading states, and production deployments.",
    ],
    requirements: [
      "Basic computer literacy and familiarity with a web browser.",
      "No prior coding experience strictly required, though curiosity helps.",
      "A laptop with VS Code and Node.js installed.",
    ],
    sections: [
      {
        title: "Web Development Foundations",
        summary: "Understand how websites and web applications work.",
        lessons: ["HTML, CSS & Responsive Layout Basics"],
      },
    ],
  },
  {
    slug: "data-analysis-python",
    title: "Data Analysis with Python",
    instructor: "Bright",
    category: "Data Analysis & Analytics",
    level: "INTERMEDIATE",
    price: 150000,
    description:
      "This comprehensive Data Analysis course teaches students how to turn raw data into meaningful insights that support better business and operational decisions. Students begin with data-analysis concepts and Python fundamentals before progressing into NumPy, Pandas, data cleaning, exploratory analysis, visualization, SQL, Excel, Power BI, basic statistics, and reporting. Throughout the course, students work with realistic datasets and progressively build a portfolio-ready analytics project.",
    objectives: [
      "Understand the end-to-end data analysis workflow from question to recommendation.",
      "Write Python fundamentals for working with collections, functions, and files.",
      "Clean, transform, merge, and aggregate datasets using NumPy and Pandas.",
      "Perform exploratory data analysis and descriptive statistics.",
      "Query relational tables with SQL and combine findings with Excel or Power BI.",
      "Build clear charts and executive summaries for stakeholders.",
    ],
    requirements: [
      "Basic familiarity with spreadsheets (Excel or Google Sheets).",
      "Comfort with basic math, averages, and percentages.",
      "Python / Jupyter Notebook or VS Code setup.",
    ],
    sections: [
      {
        title: "Introduction to Data Analysis",
        summary:
          "Understand what data analysis is, why organizations use it, and how analysts move from a business question to an evidence-based recommendation.",
        lessons: ["Data Analysis Overview & Python Setup"],
      },
    ],
  },
];

const instructors = [...new Set(courses.map((course) => course.instructor))];

async function seed() {
  for (const role of roles) {
    await database.role.upsert({
      where: { code: role.code },
      update: { name: role.name },
      create: role,
    });
  }

  for (const name of categories) {
    const slug = slugify(name);

    await database.category.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
  }

  const instructorIds = {};

  for (const name of instructors) {
    const email = `${slugify(name)}@sage-seed.example.invalid`;

    const user = await database.user.upsert({
      where: { email },
      update: {},
      create: { email },
    });

    const profile = await database.instructorProfile.upsert({
      where: { userId: user.id },
      update: {
        displayName: name,
        verificationStatus: "VERIFIED",
      },
      create: {
        userId: user.id,
        displayName: name,
        headline: "SAGE course instructor",
        verificationStatus: "VERIFIED",
      },
    });

    instructorIds[name] = profile.userId;
  }

  for (const course of courses) {
    const category = await database.category.findUniqueOrThrow({
      where: { slug: slugify(course.category) },
    });

    const courseData = {
      title: course.title,
      description: course.description,
      level: course.level,
      status: "PUBLISHED",
      price: course.price,
      currency: "NGN",
      categoryId: category.id,
      instructorId: instructorIds[course.instructor],
      learningObjectives: course.objectives,
      requirements: course.requirements,
      publishedAt: new Date("2026-11-22T00:00:00.000Z"),
    };

    const savedCourse = await database.course.upsert({
      where: { slug: course.slug },
      update: courseData,
      create: {
        ...courseData,
        slug: course.slug,
      },
    });

    for (let sectionIndex = 0; sectionIndex < course.sections.length; sectionIndex++) {
      const section = course.sections[sectionIndex];

      const savedSection = await database.courseSection.upsert({
        where: {
          courseId_orderIndex: {
            courseId: savedCourse.id,
            orderIndex: sectionIndex,
          },
        },
        update: {
          title: section.title,
          summary: section.summary,
        },
        create: {
          courseId: savedCourse.id,
          title: section.title,
          summary: section.summary,
          orderIndex: sectionIndex,
        },
      });

      for (let lessonIndex = 0; lessonIndex < section.lessons.length; lessonIndex++) {
        const lessonTitle = section.lessons[lessonIndex];

        await database.lesson.upsert({
          where: {
            sectionId_orderIndex: {
              sectionId: savedSection.id,
              orderIndex: lessonIndex,
            },
          },
          update: {
            title: lessonTitle,
            type: "VIDEO",
            resourceUrl: null,
          },
          create: {
            sectionId: savedSection.id,
            title: lessonTitle,
            type: "VIDEO",
            orderIndex: lessonIndex,
          },
        });
      }
    }
  }

  const sampleSlugs = [
    "sample-web-development",
    "sample-business-planning",
    "sample-design-fundamentals",
  ];

  const archived = await database.course.updateMany({
    where: { slug: { in: sampleSlugs } },
    data: { status: "ARCHIVED" },
  });

  process.stdout.write(
    `Seed completed: ${roles.length} roles, ${categories.length} categories, ` +
      `${instructors.length} instructor profiles and ${courses.length} original courses. ` +
      `${archived.count} fictional sample courses archived.\n`,
  );
}

seed()
  .catch((error) => {
    process.stderr.write(`Development seed failed: ${error.message}\n`);
    process.exitCode = 1;
  })
  .finally(() => database.$disconnect());
