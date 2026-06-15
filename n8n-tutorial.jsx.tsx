import { useState } from "react";

const chapters = [
  {
    id: 1,
    emoji: "🌱",
    title: "What is n8n?",
    subtitle: "Your first step into automation",
    sections: [
      {
        heading: "Think of n8n like a Smart Robot Assistant",
        content: `Imagine you work in an office. Every day you:
1. Get an email with a new order
2. Copy the order details into a spreadsheet
3. Send a Slack message to your team
4. Add the customer to your CRM

You do this 50 times a day. That's boring and wastes time!

n8n is a tool that does ALL of this automatically for you — without any manual work.`,
        example: {
          title: "Real-world analogy",
          text: "n8n = IFTTT (If This Then That) but with superpowers. It connects apps and automates tasks by building 'workflows'.",
        },
      },
      {
        heading: "What can n8n do?",
        content: `n8n can:
• Connect 400+ apps (Gmail, Slack, Google Sheets, WhatsApp, GitHub, Notion...)
• Run automations on a schedule (every hour, every Monday, etc.)
• Listen for events (new email, new form submission, webhook trigger...)
• Process and transform data
• Make decisions (if customer is VIP → send special email)`,
        example: {
          title: "Example automation",
          text: "When someone fills a Google Form → Save data to Google Sheets → Send them a welcome email → Notify your team on Slack. All without you touching anything!",
        },
      },
      {
        heading: "n8n vs Other Tools",
        content: `n8n is special because:
✅ Open Source — you can host it yourself (free!)
✅ Visual editor — drag and drop, no coding needed
✅ Code friendly — you CAN add JavaScript if you want
✅ Very powerful — handles complex logic easily
✅ Self-hostable — your data stays private`,
        example: {
          title: "Compared to alternatives",
          text: "Zapier and Make.com are similar but cost money and have limits. n8n is free to self-host and has no workflow limits!",
        },
      },
    ],
  },
  {
    id: 2,
    emoji: "🧩",
    title: "Core Concepts",
    subtitle: "The building blocks of n8n",
    sections: [
      {
        heading: "Workflows — The Big Picture",
        content: `A Workflow is the entire automation recipe from start to finish.

Think of it like a flowchart:
[Start] → [Step 1] → [Step 2] → [Step 3] → [End]

Every workflow has:
• A TRIGGER (what starts it)
• NODES (the steps/actions)
• CONNECTIONS (arrows linking nodes)`,
        example: {
          title: "Workflow example",
          text: "Workflow: 'New Customer Onboarding'\n[Form Submitted] → [Save to DB] → [Send Email] → [Add to CRM] → [Notify Team]",
        },
      },
      {
        heading: "Nodes — The Lego Blocks",
        content: `A Node is a single step in your workflow. Each node does ONE specific thing.

Types of Nodes:
🟠 Trigger Nodes — Start the workflow (e.g., 'New email received')
🔵 Action Nodes — Do something (e.g., 'Send a Slack message')
🟣 Logic Nodes — Make decisions (e.g., 'If/Else', 'Loop')
🟢 Data Nodes — Transform data (e.g., 'Set', 'Merge', 'Split')`,
        example: {
          title: "Node example",
          text: "The 'Gmail' node can either TRIGGER (when new email arrives) or ACTION (send an email). Same app, different jobs!",
        },
      },
      {
        heading: "Triggers — What Starts Everything",
        content: `A Trigger is the event that kicks off your workflow. Without a trigger, nothing runs!

Common triggers:
⏰ Schedule Trigger — runs every X minutes/hours/days
🌐 Webhook Trigger — runs when something calls a URL
📧 Email Trigger — runs when email arrives
📋 Form Trigger — runs when someone submits a form
🔄 Manual Trigger — you press 'Run' yourself`,
        example: {
          title: "Trigger example",
          text: "Schedule Trigger: 'Run every day at 9am' → Fetch weather → Send morning briefing to your WhatsApp!",
        },
      },
      {
        heading: "Connections — The Arrows",
        content: `Connections are the arrows that link nodes together. They carry DATA from one node to the next.

When Node A finishes → its output flows through the arrow → into Node B as input.

This is called the DATA FLOW and it's the heart of n8n!`,
        example: {
          title: "Data flow example",
          text: "[Google Form] gives you: { name: 'Pratyush', email: 'p@mail.com' }\n→ flows into [Gmail node] which uses that data to send: 'Hello Pratyush, welcome!'",
        },
      },
    ],
  },
  {
    id: 3,
    emoji: "📦",
    title: "Understanding Data",
    subtitle: "How n8n passes information between nodes",
    sections: [
      {
        heading: "Items — The Data Packets",
        content: `In n8n, all data travels as 'Items'. An item is just a piece of data wrapped in a standard format.

Each item looks like this:
{
  "json": {
    "name": "Pratyush",
    "email": "pratyush@gmail.com",
    "age": 25
  }
}

The 'json' part holds the actual data. n8n passes a LIST of items between nodes.`,
        example: {
          title: "Multiple items",
          text: "If you fetch 3 rows from Google Sheets, n8n creates 3 items — one per row. The next node processes each item one by one!",
        },
      },
      {
        heading: "Referencing Data with Expressions",
        content: `You can use data from previous nodes using double curly braces: {{ }}

This is called an Expression.

Syntax: {{ $json.fieldName }}

Examples:
• {{ $json.email }} → gets the email field
• {{ $json.name.toUpperCase() }} → makes name UPPERCASE
• {{ $now }} → current timestamp
• {{ $node["Gmail"].json.subject }} → data from a specific node`,
        example: {
          title: "Expression in action",
          text: "In a 'Send Email' node:\nTo: {{ $json.email }}\nSubject: Welcome {{ $json.name }}!\nBody: Hi {{ $json.name }}, your order #{{ $json.orderId }} is confirmed!",
        },
      },
      {
        heading: "The Item Loop — Automatic!",
        content: `Here's something magical about n8n:

If 10 items come into a node, n8n AUTOMATICALLY runs that node 10 times — once per item!

You don't need to write a loop. n8n does it for you.`,
        example: {
          title: "Auto-loop example",
          text: "Google Sheets returns 100 customer rows → Gmail node automatically sends 100 individual emails, one to each customer. Zero extra setup!",
        },
      },
    ],
  },
  {
    id: 4,
    emoji: "🔧",
    title: "Essential Nodes",
    subtitle: "Nodes you'll use in almost every workflow",
    sections: [
      {
        heading: "HTTP Request — Talk to Any API",
        content: `The HTTP Request node is the Swiss Army knife of n8n. It can talk to ANY website or API on the internet.

Settings:
• Method: GET (fetch data), POST (send data), PUT, DELETE
• URL: the web address to call
• Headers: extra info like API keys
• Body: data to send (for POST requests)`,
        example: {
          title: "HTTP Request example",
          text: "Get current weather:\nMethod: GET\nURL: https://api.openweathermap.org/data/2.5/weather?q=Bengaluru&appid=YOUR_KEY\n\nResponse: { temp: 28, description: 'Partly cloudy' }",
        },
      },
      {
        heading: "Set Node — Create & Modify Data",
        content: `The Set node lets you create new fields or overwrite existing ones.

Use it to:
• Rename fields (fullName → name)
• Create calculated fields
• Combine multiple fields
• Prepare data before sending elsewhere`,
        example: {
          title: "Set node example",
          text: "Input: { firstName: 'Pratyush', lastName: 'Kumar' }\n\nSet Node: fullName = {{ $json.firstName }} {{ $json.lastName }}\n\nOutput: { firstName: 'Pratyush', lastName: 'Kumar', fullName: 'Pratyush Kumar' }",
        },
      },
      {
        heading: "IF Node — Make Decisions",
        content: `The IF node splits your workflow into two paths:
• TRUE path — condition matched
• FALSE path — condition didn't match

Conditions you can check:
• Equal to / Not equal to
• Greater than / Less than
• Contains text
• Is empty / Is not empty`,
        example: {
          title: "IF node example",
          text: "Condition: {{ $json.orderAmount }} > 1000\n\nTRUE → Send VIP thank-you email with discount\nFALSE → Send standard order confirmation",
        },
      },
      {
        heading: "Code Node — Write JavaScript",
        content: `When built-in nodes aren't enough, the Code node lets you write JavaScript!

You write code that:
• Receives 'items' as input
• Processes them however you want
• Returns modified 'items' as output`,
        example: {
          title: "Code node example",
          text: "// Add a discount for orders over ₹500\nfor (const item of $input.all()) {\n  if (item.json.amount > 500) {\n    item.json.discount = '10%';\n  } else {\n    item.json.discount = '0%';\n  }\n}\nreturn $input.all();",
        },
      },
      {
        heading: "Merge Node — Combine Data",
        content: `The Merge node combines data from TWO different branches of your workflow.

Modes:
• Append — just stack all items together
• Merge by Field — like a database JOIN (match by ID)
• Combine — zip items positionally`,
        example: {
          title: "Merge example",
          text: "Branch 1: Customer info from CRM\nBranch 2: Order info from database\n\nMerge by Field (customerId) → One item with ALL customer + order details combined!",
        },
      },
    ],
  },
  {
    id: 5,
    emoji: "⚡",
    title: "Your First Workflow",
    subtitle: "Step-by-step: Build a real automation",
    sections: [
      {
        heading: "Project: Weather Alert Bot",
        content: `We'll build a workflow that:
1. Runs every morning at 8am
2. Fetches weather for Bengaluru
3. If temperature > 35°C → sends a 'Stay hydrated!' alert email
4. Otherwise → sends a normal morning briefing

This covers: Trigger, HTTP Request, IF node, Email node!`,
        example: {
          title: "Workflow map",
          text: "⏰ Schedule (8am daily)\n    ↓\n🌐 HTTP Request (get weather)\n    ↓\n🔀 IF (temp > 35?)\n   ↙         ↘\n📧 Hot Alert   📧 Normal Email",
        },
      },
      {
        heading: "Step 1: Add Schedule Trigger",
        content: `1. Open n8n → New Workflow
2. Click '+' to add first node
3. Search 'Schedule Trigger'
4. Set: Every Day at 08:00

This node will automatically run the workflow every morning.

Click 'Test step' to manually trigger it once and see it work!`,
        example: {
          title: "Schedule settings",
          text: "Trigger: Every Day\nHour: 8\nMinute: 0\n\nOutput: { 'triggerTime': '2026-06-15T08:00:00' }",
        },
      },
      {
        heading: "Step 2: Fetch Weather Data",
        content: `1. Add 'HTTP Request' node after Schedule
2. Method: GET
3. URL: https://wttr.in/Bengaluru?format=j1
   (This is a free weather API, no key needed!)
4. Click 'Test step'

You'll see JSON weather data appear in the output panel. Look for 'temp_C' field!`,
        example: {
          title: "Weather API response",
          text: "{\n  'current_condition': [{\n    'temp_C': '32',\n    'weatherDesc': [{ 'value': 'Partly cloudy' }]\n  }]\n}",
        },
      },
      {
        heading: "Step 3: Add IF Decision",
        content: `1. Add 'IF' node
2. Condition:
   • Value 1: {{ $json.current_condition[0].temp_C }}
   • Operation: Greater Than
   • Value 2: 35

Now run it! You'll see data flow to either TRUE or FALSE output based on today's temperature.`,
        example: {
          title: "IF result",
          text: "If temp is 38°C → data goes to TRUE branch\nIf temp is 30°C → data goes to FALSE branch\n\nThe IF node is the decision-maker of your workflow!",
        },
      },
      {
        heading: "Step 4: Connect Email Nodes",
        content: `For each branch (TRUE and FALSE), add a Gmail or SMTP node:

TRUE branch email:
• Subject: '🔥 Stay Hydrated! It's {{ $json.current_condition[0].temp_C }}°C today'
• Body: 'Very hot day! Drink plenty of water and avoid going out midday.'

FALSE branch email:
• Subject: '☀️ Morning Briefing - {{ $json.current_condition[0].temp_C }}°C'
• Body: 'Good morning! Weather is pleasant today. Have a great day!'

Activate the workflow and you're done! ✅`,
        example: {
          title: "Congrats!",
          text: "You just built your first real n8n automation! 🎉\n\nEvery morning at 8am, you'll get a smart weather-based email — completely automated!",
        },
      },
    ],
  },
  {
    id: 6,
    emoji: "🔗",
    title: "Webhooks",
    subtitle: "Let other apps trigger your workflows",
    sections: [
      {
        heading: "What is a Webhook?",
        content: `A Webhook is a special URL that n8n gives you. When something sends data TO that URL, your workflow starts!

Think of it like a doorbell:
• The webhook URL is your doorbell button
• When someone presses it (sends data), you're notified
• Your workflow then runs automatically`,
        example: {
          title: "Webhook use cases",
          text: "• Stripe payment received → webhook → update your database\n• GitHub code pushed → webhook → run tests\n• Form submitted on your website → webhook → save to CRM\n• Shopify new order → webhook → send to warehouse",
        },
      },
      {
        heading: "Setting Up a Webhook in n8n",
        content: `1. Add a 'Webhook' node as your trigger
2. Choose method: POST (most common)
3. n8n gives you a URL like:
   https://your-n8n.com/webhook/abc123
4. Copy that URL
5. Paste it into whatever app you want to connect
6. Now when that app sends data, your workflow runs!`,
        example: {
          title: "Webhook flow",
          text: "Website Form → submits to webhook URL\n    ↓\nn8n receives: { name: 'Pratyush', email: 'p@mail.com', message: 'Hello!' }\n    ↓\nWorkflow processes → sends email, saves to sheet, etc.",
        },
      },
      {
        heading: "Webhook vs Schedule — When to Use Which?",
        content: `Use SCHEDULE when:
• You need to do something at regular intervals
• Examples: daily report, hourly sync, weekly backup

Use WEBHOOK when:
• You need to react to something happening NOW
• Examples: new order, form submission, payment received

The key difference: Schedule = time-based, Webhook = event-based`,
        example: {
          title: "Decision guide",
          text: "'Send daily sales report' → Schedule Trigger\n'Process new order instantly' → Webhook Trigger\n'Check for new emails every 5 min' → Schedule Trigger\n'React to GitHub push' → Webhook Trigger",
        },
      },
    ],
  },
  {
    id: 7,
    emoji: "🛡️",
    title: "Error Handling",
    subtitle: "What to do when things go wrong",
    sections: [
      {
        heading: "Why Errors Happen",
        content: `Automations can fail because:
• API is down or slow
• Data format changed
• API rate limit hit
• Wrong credentials
• Network timeout

Without error handling, your whole workflow just STOPS and you might not even know!`,
        example: {
          title: "Real problem",
          text: "Your workflow sends 1000 emails. On email #450, the email server rejects one due to invalid address. Without error handling → remaining 550 emails never send!",
        },
      },
      {
        heading: "Try/Catch with Error Trigger",
        content: `n8n has a built-in 'Error Trigger' node. Add it as a separate workflow that runs whenever your main workflow fails.

Steps:
1. Create a second workflow
2. Add 'Error Trigger' as the first node
3. Add notification (Slack/Email): 'Workflow X failed! Error: {{ $json.error.message }}'
4. In your main workflow settings → link this error workflow`,
        example: {
          title: "Error notification",
          text: "Error Trigger → Slack message:\n'🚨 ALERT: Workflow 'Daily Sales Report' failed!\nError: Cannot connect to database\nTime: {{ $now }}\nPlease check immediately!'",
        },
      },
      {
        heading: "Continue on Error",
        content: `For individual nodes, you can enable 'Continue on Error'. This means even if THIS node fails, the workflow keeps going.

Useful for:
• Sending to multiple channels (if Slack fails, still send email)
• Processing bulk items (if one fails, process the rest)

Find this in: Node Settings → 'On Error' → 'Continue'`,
        example: {
          title: "Continue example",
          text: "Sending 100 emails with 'Continue on Error' ON:\n• Email 1-49: Success ✅\n• Email 50: Failed (bad address) — logs error, continues\n• Email 51-100: Success ✅\n\nAll 99 valid emails still delivered!",
        },
      },
    ],
  },
  {
    id: 8,
    emoji: "🚀",
    title: "Real Project Ideas",
    subtitle: "Practice with these beginner automations",
    sections: [
      {
        heading: "Project 1: Lead Capture System",
        content: `Build: Google Form → Google Sheets → Email notification

Steps:
1. Google Form Trigger (when form submitted)
2. Google Sheets node → append row with form data
3. Gmail node → send welcome email to the person
4. Gmail node → notify yourself about new lead

Difficulty: ⭐ Beginner`,
        example: {
          title: "Use case",
          text: "Perfect for: collecting freelance inquiries, event registrations, newsletter signups. Every submission automatically logged AND both parties notified!",
        },
      },
      {
        heading: "Project 2: Daily News Digest",
        content: `Build: Schedule → RSS Feed → Filter → Email

Steps:
1. Schedule Trigger (every morning 7am)
2. RSS Feed node → fetch tech news headlines
3. IF node → only keep articles with 'AI' in title
4. Gmail node → send digest email with filtered headlines

Difficulty: ⭐⭐ Beginner+`,
        example: {
          title: "Output",
          text: "Every morning you get a personalized email with only the AI news articles from TechCrunch — automatically filtered and delivered!",
        },
      },
      {
        heading: "Project 3: Social Media Monitor",
        content: `Build: Schedule → Twitter/Reddit Search → IF → Slack Alert

Steps:
1. Schedule Trigger (every 30 min)
2. HTTP Request → search Reddit API for your brand name
3. IF node → sentiment analysis (contains negative words?)
4. Slack node → alert your team about negative mentions

Difficulty: ⭐⭐⭐ Intermediate`,
        example: {
          title: "Business value",
          text: "Never miss when someone mentions your product negatively online! Catch PR issues before they escalate. This kind of tool costs ₹10,000+/month as a service — you built it free!",
        },
      },
      {
        heading: "Your Learning Roadmap",
        content: `Week 1: Install n8n, understand interface, build weather alert workflow
Week 2: Connect Google Sheets + Gmail, build lead capture
Week 3: Learn Webhooks, build form automation
Week 4: Try HTTP Request with a public API
Week 5: Add IF nodes and branching logic
Week 6: Build a complete project combining all skills

Then explore: Sub-workflows, custom functions, databases, AI nodes!`,
        example: {
          title: "Pro tip",
          text: "The n8n community (community.n8n.io) has 1000s of free workflow templates. Start by importing one and studying HOW it's built — best way to learn!",
        },
      },
    ],
  },
];

export default function N8NTutorial() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [showExample, setShowExample] = useState({});

  const chapter = chapters[activeChapter];
  const section = chapter.sections[activeSection];

  const toggleExample = (key) => {
    setShowExample((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const goNext = () => {
    if (activeSection < chapter.sections.length - 1) {
      setActiveSection(activeSection + 1);
      setShowExample({});
    } else if (activeChapter < chapters.length - 1) {
      setActiveChapter(activeChapter + 1);
      setActiveSection(0);
      setShowExample({});
    }
  };

  const goPrev = () => {
    if (activeSection > 0) {
      setActiveSection(activeSection - 1);
      setShowExample({});
    } else if (activeChapter > 0) {
      setActiveChapter(activeChapter - 1);
      setActiveSection(chapters[activeChapter - 1].sections.length - 1);
      setShowExample({});
    }
  };

  const isFirst = activeChapter === 0 && activeSection === 0;
  const isLast =
    activeChapter === chapters.length - 1 &&
    activeSection === chapter.sections.length - 1;

  const totalSections = chapters.reduce((s, c) => s + c.sections.length, 0);
  const completedSections =
    chapters
      .slice(0, activeChapter)
      .reduce((s, c) => s + c.sections.length, 0) + activeSection;
  const progress = Math.round((completedSections / totalSections) * 100);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#0f1117", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1f2e 0%, #0f1117 100%)", borderBottom: "1px solid #2d3748", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ fontSize: "28px" }}>⚡</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: "18px", color: "#f97316" }}>n8n Beginner Course</div>
          <div style={{ fontSize: "12px", color: "#718096" }}>Complete Guide · 8 Chapters</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ fontSize: "13px", color: "#718096" }}>{progress}% done</div>
          <div style={{ width: "100px", height: "6px", background: "#2d3748", borderRadius: "99px", overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #f97316, #fb923c)", borderRadius: "99px", transition: "width 0.4s ease" }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", height: "calc(100vh - 65px)" }}>
        {/* Sidebar */}
        <div style={{ width: "220px", background: "#141720", borderRight: "1px solid #2d3748", overflowY: "auto", flexShrink: 0 }}>
          {chapters.map((ch, ci) => (
            <div key={ch.id}>
              <button
                onClick={() => { setActiveChapter(ci); setActiveSection(0); setShowExample({}); }}
                style={{
                  width: "100%", textAlign: "left", padding: "12px 16px", border: "none", cursor: "pointer",
                  background: activeChapter === ci ? "#1e2330" : "transparent",
                  borderLeft: activeChapter === ci ? "3px solid #f97316" : "3px solid transparent",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "16px", marginBottom: "2px" }}>{ch.emoji}</div>
                <div style={{ fontSize: "12px", fontWeight: 600, color: activeChapter === ci ? "#f97316" : "#a0aec0", lineHeight: 1.3 }}>
                  Ch {ch.id}: {ch.title}
                </div>
              </button>
              {activeChapter === ci && (
                <div style={{ background: "#0f1117", paddingLeft: "16px" }}>
                  {ch.sections.map((sec, si) => (
                    <button
                      key={si}
                      onClick={() => { setActiveSection(si); setShowExample({}); }}
                      style={{
                        width: "100%", textAlign: "left", padding: "8px 12px", border: "none", cursor: "pointer",
                        background: activeSection === si ? "#1a2035" : "transparent",
                        borderRadius: "6px", marginBottom: "2px",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: activeSection === si ? "#fb923c" : "#718096", lineHeight: 1.4 }}>
                        {si + 1}. {sec.heading.length > 28 ? sec.heading.slice(0, 28) + "…" : sec.heading}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "32px" }}>
          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            {/* Chapter badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{ background: "#f97316", color: "#fff", fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "99px" }}>
                CHAPTER {chapter.id}
              </span>
              <span style={{ color: "#718096", fontSize: "13px" }}>{chapter.subtitle}</span>
            </div>

            {/* Chapter title */}
            <h1 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "8px", background: "linear-gradient(90deg, #f97316, #fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {chapter.emoji} {chapter.title}
            </h1>

            {/* Section pills */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "32px" }}>
              {chapter.sections.map((sec, si) => (
                <button
                  key={si}
                  onClick={() => { setActiveSection(si); setShowExample({}); }}
                  style={{
                    padding: "4px 12px", borderRadius: "99px", border: "1px solid",
                    borderColor: activeSection === si ? "#f97316" : "#2d3748",
                    background: activeSection === si ? "rgba(249,115,22,0.15)" : "transparent",
                    color: activeSection === si ? "#f97316" : "#718096",
                    fontSize: "12px", cursor: "pointer", fontWeight: 500,
                  }}
                >
                  {si + 1}. {sec.heading.split(" ").slice(0, 3).join(" ")}…
                </button>
              ))}
            </div>

            {/* Section content */}
            <div style={{ background: "#141720", border: "1px solid #2d3748", borderRadius: "16px", padding: "28px", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "20px", color: "#f1f5f9" }}>
                📌 {section.heading}
              </h2>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.9, color: "#cbd5e0", fontSize: "15px", fontFamily: "inherit" }}>
                {section.content}
              </div>
            </div>

            {/* Example toggle */}
            <div style={{ background: "#0d1526", border: "1px solid #2563eb44", borderRadius: "12px", overflow: "hidden", marginBottom: "28px" }}>
              <button
                onClick={() => toggleExample(`${activeChapter}-${activeSection}`)}
                style={{
                  width: "100%", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: "none", border: "none", cursor: "pointer", color: "#60a5fa", fontWeight: 600, fontSize: "14px",
                }}
              >
                <span>💡 {section.example.title}</span>
                <span style={{ fontSize: "18px", transition: "transform 0.2s", transform: showExample[`${activeChapter}-${activeSection}`] ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
              </button>
              {showExample[`${activeChapter}-${activeSection}`] && (
                <div style={{ padding: "0 20px 20px", borderTop: "1px solid #2563eb33" }}>
                  <pre style={{
                    whiteSpace: "pre-wrap", fontFamily: "'Courier New', monospace", fontSize: "13px",
                    color: "#93c5fd", lineHeight: 1.8, margin: "16px 0 0", background: "#0a0f1e",
                    padding: "16px", borderRadius: "8px", border: "1px solid #1e3a5f",
                  }}>
                    {section.example.text}
                  </pre>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                onClick={goPrev}
                disabled={isFirst}
                style={{
                  padding: "10px 24px", borderRadius: "8px", border: "1px solid #2d3748",
                  background: isFirst ? "transparent" : "#1e2330", color: isFirst ? "#4a5568" : "#e2e8f0",
                  cursor: isFirst ? "not-allowed" : "pointer", fontWeight: 600, fontSize: "14px",
                }}
              >
                ← Previous
              </button>

              <div style={{ fontSize: "13px", color: "#718096" }}>
                Section {activeSection + 1} of {chapter.sections.length}
              </div>

              <button
                onClick={goNext}
                disabled={isLast}
                style={{
                  padding: "10px 24px", borderRadius: "8px", border: "none",
                  background: isLast ? "#2d3748" : "linear-gradient(90deg, #ea580c, #f97316)",
                  color: isLast ? "#4a5568" : "#fff",
                  cursor: isLast ? "not-allowed" : "pointer", fontWeight: 600, fontSize: "14px",
                }}
              >
                {isLast ? "Complete! 🎉" : "Next →"}
              </button>
            </div>

            {isLast && (
              <div style={{ marginTop: "24px", padding: "24px", background: "linear-gradient(135deg, #14271a, #0f1117)", border: "1px solid #16a34a55", borderRadius: "12px", textAlign: "center" }}>
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>🎓</div>
                <div style={{ fontWeight: 700, fontSize: "20px", color: "#4ade80", marginBottom: "8px" }}>Course Complete!</div>
                <div style={{ color: "#86efac", fontSize: "14px" }}>You now know the fundamentals of n8n. Go build something awesome!</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}