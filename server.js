import express from "express";

const app = express();
app.set("view engine", "ejs");
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

// Request logger middleware
function requestLogger(req, res, next) {
    const time = new Date().toLocaleTimeString();

    console.log(
        `[Nexora] ${time} | ${req.method} ${req.path}`
    );

    next();
}

app.use(requestLogger);
// Shared management announcement middleware
function managementAnnouncement(req, res, next) {
    res.locals.announcement =
        "Brent: All meetings have been extended to improve our efficiency in reducing meeting times.";

    next();
}

app.use(managementAnnouncement);
// Team page tracking middleware
function teamPageTracker(req, res, next) {
    console.log(
        "[Brent] Leadership directory engagement detected."
    );

    next();
}

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

const team = [
    {
        id: 1,
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        department: "Executive",
        status: "Active",
        description: "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
        image: "/images/blaine.jpg"
    },
    {
        id: 2,
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        department: "Development",
        status: "Active",
        description: "Builds the things management has already announced.",
        image: "/images/eli.jpg"
    },
    {
        id: 3,
        name: "Madison Vale",
        title: "Vice President of People, Culture & Human Optimization",
        department: "Human Optimization",
        status: "Active",
        description: "Helping employees reach their full algorithmically determined potential.",
        image: "/images/madison.jpg"
    },
    {
        id: 4,
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        department: "Strategy",
        status: "Active",
        description: "Aligning strategic outcomes with other strategically aligned outcomes.",
        image: "/images/brent.jpg"
    },
    {
        id: 5,
        name: "Marcus Bennett",
        title: "Chief Executive Procrastination Officer",
        department: "Executive",
        status: "Active",
        description: "Develops innovative strategies for postponing important decisions until the next meeting.",
        image: "/images/brent.jpg"
    }
];
const services = [
    {
        id: 1,
        name: "AI Strategy",
        category: "Consulting"
    },
    {
        id: 2,
        name: "Digital Transformation",
        category: "Technology"
    },
    {
        id: 3,
        name: "Strategic Alignment",
        category: "Apparently a Service"
    },
    {
        id: 4,
        name: "Innovation Enablement",
        category: "Technology"
    }
];

app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Welcome to Nexora Solutions</h1>

    <h2>Innovating Tomorrow. Today.</h2>

    <p>
      Nexora Solutions helps organizations use technology
      to improve the way they work and prepare for the future.
    </p>

    <h2>What We Do</h2>

    <ul>
      <li>Digital transformation</li>
      <li>AI-powered solutions</li>
      <li>Business optimization</li>
      <li>Strategic technology planning</li>
    </ul>
  `);
});

// About page
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About Nexora",
        companyMessage: "Empowering innovation through strategic synergy.",
        activePage: "about"
    });
});

// Services page
app.get("/services", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Our Services</h1>

    <p>
      Nexora provides technology services designed to help
      businesses improve their systems and daily operations.
    </p>

    <h2>Services We Offer</h2>

    <ul>
      <li>AI-powered solutions</li>
      <li>Technology consulting</li>
      <li>Digital transformation</li>
      <li>Business optimization</li>
    </ul>
  `);
});

// Careers page
app.get("/careers", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Careers at Nexora</h1>

    <p>
      Join Nexora and become part of a future-focused company
      where people and technology work together.
    </p>
  `);
});

// Innovation page
app.get("/innovation", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Innovation at Nexora</h1>

    <p>
      Nexora transforms emerging possibilities into scalable
      innovation ecosystems designed for tomorrow's opportunities.
    </p>
  `);
});

// Synergy page
app.get("/synergy", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Synergy</h1>

    <p>
      Synergy happens when aligned stakeholders leverage
      cross-functional momentum toward shared strategic outcomes.
    </p>
  `);
});

// Leadership page
app.get("/leadership", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Nexora Leadership</h1>

    <p>Meet the leadership team at Nexora Solutions.</p>
  `);
});

// Employee Survival Guide
app.get("/employee-survival-guide", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Employee Survival Guide</h1>

    <p>Rule #1: Do what you are told.</p>
    <p>Rule #2: Follow Rule #1.</p>
  `);
});

// Team page
app.get("/team", teamPageTracker, (req, res) => {
    res.render("team", {
        pageTitle: "Meet the Nexora Leadership Team",
        departmentMessage:
            "Innovation is our strategy. Alignment is our passion.",
        managementName: "Brent Chadwick",
        managementMessage:
            "Our newest strategic initiative is to synchronize our synergies until every department is fully aligned with the alignment of our organizational alignment goals.",
        employees: team,
        activePage: "team"
    });
});

app.get("/api/team", (req, res) => {
    res.json(team);
});

app.get("/api/services", (req, res) => {
    res.json(services);
});

app.get("/request", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>Contact Nexora</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <main>
                <section>
                    <h1>Strategic Service Experience
                    Optimization Request</h1>

                    <p>
                        Tell Nexora how we can help you
                        achieve your strategic objectives.
                    </p>

                    <form action="/request" method="POST">
                        <p>
                            <label for="name">Your Name</label>
                            <input type="text" id="name"
                                   name="name" required>
                        </p>

                        <p>
                            <label for="category">
                                Request Category
                            </label>
                            <select id="category"
                                    name="category" required>
                                <option value="">
                                    Select a category
                                </option>
                                <option value="General Question">
                                    General Question
                                </option>
                                <option value="Service Request">
                                    Service Request
                                </option>
                                <option value="Strategic Alignment">
                                    Strategic Alignment
                                </option>
                                <option value="Digital Transformation">
                                    Digital Transformation
                                </option>
                            </select>
                        </p>

                        <p>
                            <label for="message">Your Message</label>
                            <textarea id="message"
                                      name="message"
                                      rows="5" required></textarea>
                        </p>

                        <button type="submit">
                            Submit Request
                        </button>
                    </form>
                </section>
            </main>
        </body>
        </html>
    `);
});

app.post("/request", (req, res) => {
    const name = req.body.name;
    const category = req.body.category;
    const message = req.body.message;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !category.trim() ||
        !message.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("New Nexora request received.");
    console.log("Category:", category);

    res.send(`
        <h1>Request Received</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your ${escapeHTML(category)}
            request has been received.
        </p>

        <p>
            A member of our strategic engagement team
            will review your request.
        </p>

        <a href="/request">Submit another request</a>
    `);
});

// Fallback 404 handler
app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

// Centralized error handler
app.use((err, req, res, next) => {
    console.error("[Nexora Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

app.listen(PORT, () => {
  console.log(`Nexora server running at http://localhost:${PORT}`);
});