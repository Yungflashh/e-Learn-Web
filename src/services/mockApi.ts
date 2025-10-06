import type { ModuleItem, User } from "../types/types";

const STORAGE_MODULES = "mock_modules_v1";
const STORAGE_USERS = "mock_users_v1";
const STORAGE_PROGRESS = "mock_progress_v1";
const STORAGE_SESSION = "mock_session_v1";

/** Utilities */
const sleep = (ms = 300) => new Promise((res) => setTimeout(res, ms));
const uid = (prefix = "") => prefix + Math.random().toString(36).substring(2, 9);

function readJSON<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
function writeJSON(key: string, data: any) {
  localStorage.setItem(key, JSON.stringify(data));
}

function seedModules() {
  const exists = localStorage.getItem(STORAGE_MODULES);
  if (exists) return;

  const createLessons = (moduleId: string, baseTitle: string, topics: string[]): ModuleItem["lessons"] => {
    return topics.map((topic, index) => {
      let examples: string[] = [];


      if (topic === "Introduction to HTML") {
        examples = [
          "Creating a simple HTML page with <html>, <head>, and <body> tags",
          "Adding headings with <h1> and paragraphs with <p>"
        ];
      } else if (topic === "Basic Tags & Structure") {
        examples = [
          "Using <div> and <span> to group content",
          "Applying semantic tags like <header>, <footer>, and <section>"
        ];
      } else if (topic === "Forms and Inputs") {
        examples = [
          "Building a login form with username and password inputs",
          "Using <input type='checkbox'> and <select> dropdowns"
        ];
      } else if (topic === "CSS Syntax & Selectors") {
        examples = [
          "Styling elements with classes and IDs",
          "Changing font size and colors with CSS properties"
        ];
      } else if (topic === "Flexbox and Grid") {
        examples = [
          "Creating a navigation bar with Flexbox layout",
          "Designing a gallery grid with CSS Grid"
        ];
      } else if (topic === "Responsive Design") {
        examples = [
          "Writing media queries for mobile devices",
          "Making images scale fluidly across screen sizes"
        ];
      } else if (topic === "JavaScript Basics") {
        examples = [
          "Declaring variables with let and const",
          "Writing a function to add two numbers"
        ];
      } else if (topic === "DOM Manipulation") {
        examples = [
          "Changing the text of an element via JavaScript",
          "Adding/removing CSS classes dynamically"
        ];
      } else if (topic === "Events and Listeners") {
        examples = [
          "Handling button click events",
          "Listening for form submission"
        ];
      } else if (topic === "Mini Project: Build a Portfolio Page") {
        examples = [
          "Structuring sections like About, Projects, and Contact",
          "Linking between sections with navigation"
        ];
      }

      else if (topic === "Variables and Data Types") {
        examples = [
          "Assigning numbers, strings, and booleans to variables",
          "Checking variable types using the type() function"
        ];
      } else if (topic === "Control Flow (if/else)") {
        examples = [
          "Using if to check if a number is positive",
          "Using else to handle other cases"
        ];
      } else if (topic === "Loops (for & while)") {
        examples = [
          "Looping through a list with a for loop",
          "Counting down from 10 with a while loop"
        ];
      } else if (topic === "Functions and Scope") {
        examples = [
          "Writing a function that returns the square of a number",
          "Understanding local vs global variables"
        ];
      } else if (topic === "Lists and Tuples") {
        examples = [
          "Creating a list of favorite movies",
          "Using tuples to store coordinates"
        ];
      } else if (topic === "Dictionaries and Sets") {
        examples = [
          "Storing user info in a dictionary",
          "Using a set to remove duplicates from a list"
        ];
      } else if (topic === "File I/O") {
        examples = [
          "Reading lines from a text file",
          "Writing strings to a file"
        ];
      } else if (topic === "Error Handling") {
        examples = [
          "Using try/except to catch division by zero",
          "Raising an exception when input is invalid"
        ];
      } else if (topic === "Basic OOP Concepts") {
        examples = [
          "Defining a class Person with attributes",
          "Creating an object and calling its methods"
        ];
      } else if (topic === "Mini Project: Command-line To-do App") {
        examples = [
          "Adding tasks to a list via command line",
          "Marking tasks as completed"
        ];
      }

      else if (topic === "What is Version Control?") {
        examples = [
          "Tracking changes to a README file over time",
          "Reverting to a previous commit when bugs appear"
        ];
      } else if (topic === "Installing Git & Setup") {
        examples = [
          "Installing Git on Windows or Mac",
          "Setting username and email with git config"
        ];
      } else if (topic === "Initializing Repos") {
        examples = [
          "Running git init to create a new repository",
          "Adding files and making the first commit"
        ];
      } else if (topic === "Staging & Committing") {
        examples = [
          "Using git add to stage files",
          "Committing changes with git commit -m"
        ];
      } else if (topic === "Branching Strategy") {
        examples = [
          "Creating a new branch for a feature",
          "Switching between branches with git checkout"
        ];
      } else if (topic === "Merging and Conflict Resolution") {
        examples = [
          "Merging a feature branch into main",
          "Resolving conflicts manually in code files"
        ];
      } else if (topic === "Working with Remote Repos") {
        examples = [
          "Pushing commits to GitHub with git push",
          "Pulling remote changes with git pull"
        ];
      } else if (topic === "GitHub Basics") {
        examples = [
          "Creating a repository on GitHub website",
          "Cloning a GitHub repo locally"
        ];
      } else if (topic === "Pull Requests & Code Review") {
        examples = [
          "Opening a pull request for code review",
          "Commenting on lines of code in the PR"
        ];
      } else if (topic === "Best Practices for Teams") {
        examples = [
          "Writing clear commit messages",
          "Keeping pull requests small and focused"
        ];
      }

      else if (topic === "JSX and Virtual DOM") {
        examples = [
          "Writing JSX syntax mixing HTML and JavaScript",
          "How React updates the Virtual DOM efficiently"
        ];
      } else if (topic === "Components & Props") {
        examples = [
          "Creating a functional component that receives props",
          "Passing data from parent to child components"
        ];
      } else if (topic === "State & Lifecycle") {
        examples = [
          "Using useState hook to manage state",
          "Using useEffect to run code on component mount"
        ];
      } else if (topic === "Event Handling") {
        examples = [
          "Handling button click events with onClick",
          "Updating state in event handlers"
        ];
      } else if (topic === "Conditional Rendering") {
        examples = [
          "Showing different content based on a condition",
          "Rendering components conditionally using &&"
        ];
      } else if (topic === "Lists and Keys") {
        examples = [
          "Rendering a list of items with map()",
          "Using unique keys for list elements"
        ];
      } else if (topic === "Forms in React") {
        examples = [
          "Creating controlled inputs with state",
          "Handling form submission events"
        ];
      } else if (topic === "Hooks Overview") {
        examples = [
          "Using useState and useEffect hooks",
          "Introduction to custom hooks"
        ];
      } else if (topic === "useEffect & useState Deep Dive") {
        examples = [
          "Fetching data in useEffect hook",
          "Managing complex state with useState"
        ];
      } else if (topic === "Project: Build a Todo App") {
        examples = [
          "Adding, deleting, and toggling todo items",
          "Persisting todos in localStorage"
        ];
      }

      else if (topic === "Node.js Overview") {
        examples = [
          "Running a simple Hello World server",
          "Using console.log for debugging"
        ];
      } else if (topic === "Working with Modules") {
        examples = [
          "Importing and exporting functions between files",
          "Using built-in Node.js modules like fs"
        ];
      } else if (topic === "File System & Streams") {
        examples = [
          "Reading files asynchronously with fs module",
          "Writing data to files"
        ];
      } else if (topic === "Intro to Express.js") {
        examples = [
          "Creating a basic Express server",
          "Defining GET and POST routes"
        ];
      } else if (topic === "Handling Routes") {
        examples = [
          "Serving HTML pages on different URLs",
          "Using route parameters and query strings"
        ];
      } else if (topic === "Middleware Functions") {
        examples = [
          "Logging requests with custom middleware",
          "Parsing JSON request bodies"
        ];
      } else if (topic === "RESTful APIs") {
        examples = [
          "Building CRUD API endpoints",
          "Using HTTP verbs correctly"
        ];
      } else if (topic === "Request & Response Objects") {
        examples = [
          "Accessing URL params in request object",
          "Sending JSON responses"
        ];
      } else if (topic === "Error") {
        examples = [
          "Handling 404 errors with middleware",
          "Sending error messages in API responses"
        ];
      } else if (topic === "Building a Simple API") {
        examples = [
          "Creating API to manage users",
          "Testing API with Postman"
        ];
      }

      else if (topic === "Database Fundamentals") {
        examples = [
          "Understanding tables, rows, and columns",
          "Differences between relational and non-relational DBs"
        ];
      } else if (topic === "Data Types & Schemas") {
        examples = [
          "Defining VARCHAR, INT, DATE columns",
          "Creating table schemas"
        ];
      } else if (topic === "CRUD Operations") {
        examples = [
          "Writing SELECT, INSERT, UPDATE, DELETE queries",
          "Modifying data in a sample database"
        ];
      } else if (topic === "Filtering & Sorting") {
        examples = [
          "Using WHERE clause to filter results",
          "Sorting results with ORDER BY"
        ];
      } else if (topic === "Joins (Inner, Left, Right)") {
        examples = [
          "Joining customers and orders tables",
          "Understanding difference between join types"
        ];
      } else if (topic === "Indexes & Optimization") {
        examples = [
          "Creating indexes on frequently queried columns",
          "Improving query performance"
        ];
      } else if (topic === "Transactions & ACID") {
        examples = [
          "Using BEGIN and COMMIT to control transactions",
          "Ensuring data consistency with rollback"
        ];
      } else if (topic === "Stored Procedures & Views") {
        examples = [
          "Creating reusable stored procedures",
          "Using views to simplify complex queries"
        ];
      } else if (topic === "Normalization & Keys") {
        examples = [
          "Applying normalization rules to database tables",
          "Defining primary and foreign keys"
        ];
      } else if (topic === "Mini Project: Build a Simple Inventory DB") {
        examples = [
          "Designing tables for products and suppliers",
          "Writing queries to add and view inventory"
        ];
      }

      else {
        examples = [
          `Example 1 for ${topic}`,
          `Example 2 for ${topic}`
        ];
      }

      return {
        id: `${moduleId}l${index + 1}`,
        title: `${baseTitle} ${index + 1}: ${topic}`,
        content: `This lesson covers "${topic}" in detail, helping you understand the core concepts and apply them practically.`,
        objectives: [
          `Gain a solid understanding of ${topic}`,
          `Learn how to apply ${topic} in real scenarios`
        ],
        keyConcepts: [
          `${topic} basics`,
          `${topic} best practices`
        ],
        examples,
        resources: [
          {
            title: `Learn more about ${topic} on MDN or official docs`,
            url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(topic)}`
          }
        ],
        quiz: {
          questions: [
            {
              question: `What is the main purpose of ${topic}?`,
              options: [
                `To do something unrelated`,
                `To understand and apply ${topic}`,
                `To avoid using ${topic}`
              ],
              answer: 1
            }
          ]
        }
      };
    });
  };

  const modules: ModuleItem[] = [
    {
      id: "tech1",
      title: "Web Development Basics",
      description: "Learn the fundamentals of building websites with HTML, CSS, and JavaScript.",
      lessons: createLessons("tech1", "Web Dev", [
        "Introduction to HTML",
        "Basic Tags & Structure",
        "Forms and Inputs",
        "CSS Syntax & Selectors",
        "Flexbox and Grid",
        "Responsive Design",
        "JavaScript Basics",
        "DOM Manipulation",
        "Events and Listeners",
        "Mini Project: Build a Portfolio Page",
      ]),
    },
    {
      id: "tech2",
      title: "Intro to Programming with Python",
      description: "Start your coding journey with core programming concepts using Python.",
      lessons: createLessons("tech2", "Python", [
        "Variables and Data Types",
        "Control Flow (if/else)",
        "Loops (for & while)",
        "Functions and Scope",
        "Lists and Tuples",
        "Dictionaries and Sets",
        "File I/O",
        "Error Handling",
        "Basic OOP Concepts",
        "Mini Project: Command-line To-do App",
      ]),
    },
    {
      id: "tech3",
      title: "Git & Version Control",
      description: "Understand how Git helps manage code changes and collaborate with others.",
      lessons: createLessons("tech3", "Git", [
        "What is Version Control?",
        "Installing Git & Setup",
        "Initializing Repos",
        "Staging & Committing",
        "Branching Strategy",
        "Merging and Conflict Resolution",
        "Working with Remote Repos",
        "GitHub Basics",
        "Pull Requests & Code Review",
        "Best Practices for Teams",
      ]),
    },
    {
      id: "tech4",
      title: "React.js Fundamentals",
      description: "Learn React.js for building interactive web applications.",
      lessons: createLessons("tech4", "React", [
        "JSX and Virtual DOM",
        "Components & Props",
        "State & Lifecycle",
        "Event Handling",
        "Conditional Rendering",
        "Lists and Keys",
        "Forms in React",
        "Hooks Overview",
        "useEffect & useState Deep Dive",
        "Project: Build a Todo App",
      ]),
    },
    {
      id: "tech5",
      title: "Node.js & Express Basics",
      description: "Build backend servers and APIs with Node.js and Express framework.",
      lessons: createLessons("tech5", "Node.js", [
        "Node.js Overview",
        "Working with Modules",
        "File System & Streams",
        "Intro to Express.js",
        "Handling Routes",
        "Middleware Functions",
        "RESTful APIs",
        "Request & Response Objects",
        "Error Handling",
        "Building a Simple API",
      ]),
    },
    {
      id: "tech6",
      title: "SQL & Databases",
      description: "Learn how to store, query, and manage data using SQL databases.",
      lessons: createLessons("tech6", "SQL", [
        "Database Fundamentals",
        "Data Types & Schemas",
        "CRUD Operations",
        "Filtering & Sorting",
        "Joins (Inner, Left, Right)",
        "Indexes & Optimization",
        "Transactions & ACID",
        "Stored Procedures & Views",
        "Normalization & Keys",
        "Mini Project: Build a Simple Inventory DB",
      ]),
    },
  ];

  writeJSON(STORAGE_MODULES, modules);
}

seedModules();

/** Auth simulated */
export async function signup(email: string, password: string, name?: string) {
  await sleep();
  const users = readJSON<{ [k: string]: { id: string; email: string; password: string; name?: string } }>(STORAGE_USERS, {});
  if (Object.values(users).find((user) => user.email === email)) {
    throw new Error("Email already in use");
  }
  const id = uid("u_");
  users[id] = { id, email, password, name };
  writeJSON(STORAGE_USERS, users);
  const token = uid("t_");
  writeJSON(STORAGE_SESSION, { token, userId: id });
  return { user: { id, email, name }, token };
}

export async function login(email: string, password: string) {
  await sleep();
  const users = readJSON<{ [k: string]: { id: string; email: string; password: string; name?: string } }>(STORAGE_USERS, {});
  const found = Object.values(users).find((user) => user.email === email && user.password === password);
  if (!found) throw new Error("Invalid credentials");
  const token = uid("t_");
  writeJSON(STORAGE_SESSION, { token, userId: found.id });
  return { user: { id: found.id, email: found.email, name: found.name }, token };
}

export function logout() {
  localStorage.removeItem(STORAGE_SESSION);
}

export function currentUser(): User | null {
  const s = readJSON<{ token: string; userId: string } | null>(STORAGE_SESSION, null);
  if (!s) return null;
  const users = readJSON<Record<string, any>>(STORAGE_USERS, {});
  const u = users[s.userId];
  if (!u) return null;
  return { id: u.id, email: u.email, name: u.name };
}

export async function getModules(): Promise<ModuleItem[]> {
  await sleep(150);
  return readJSON<ModuleItem[]>(STORAGE_MODULES, []);
}

export async function getModuleById(id: string): Promise<ModuleItem | null> {
  await sleep(150);
  const modules = readJSON<ModuleItem[]>(STORAGE_MODULES, []);
  return modules.find((m) => m.id === id) ?? null;
}

export async function postProgress(userId: string, moduleId: string, percent: number) {
  await sleep(100);
  const progress = readJSON<Record<string, Record<string, number>>>(STORAGE_PROGRESS, {});
  if (!progress[userId]) progress[userId] = {};
  progress[userId][moduleId] = percent;
  writeJSON(STORAGE_PROGRESS, progress);
  return { success: true };
}

export function getProgress(userId: string) {
  const progress = readJSON<Record<string, Record<string, number>>>(STORAGE_PROGRESS, {});
  return progress[userId] ?? {};
}

export async function sendHelpRequest(userId: string, message: string) {
  await sleep(150);
  const helpLog = readJSON<{ id: string; userId: string; message: string; createdAt: string }[]>("mock_help_v1", []);
  const entry = { id: uid("h_"), userId, message, createdAt: new Date().toISOString() };
  helpLog.push(entry);
  writeJSON("mock_help_v1", helpLog);
  console.info("Help request saved", entry);
  return entry;
}
