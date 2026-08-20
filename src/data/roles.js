export const evidenceLevels = {
  none: { label: "Not yet", shortLabel: "Not yet", factor: 0 },
  learning: { label: "Learning", shortLabel: "Learning", factor: 0.35 },
  practised: { label: "Practised", shortLabel: "Practised", factor: 0.7 },
  evidence: {
    label: "Portfolio evidence",
    shortLabel: "Evidence",
    factor: 1,
  },
};

export const roles = {
  "Data Analyst": {
    title: "Data Analyst",
    description:
      "Turn raw data into clear insight that helps teams make better business decisions.",
    skills: {
      SQL: {
        weight: 25,
        category: "Technical",
        why: "SQL is central to extracting, joining and validating business data.",
        actions: [
          "Practise joins, CTEs and window functions on a realistic dataset.",
          "Publish a SQL analysis with business questions and conclusions.",
        ],
      },
      Excel: {
        weight: 15,
        category: "Technical",
        why: "Excel remains a common tool for rapid analysis and stakeholder reporting.",
        actions: [
          "Build a clean workbook using formulas, lookups and pivot tables.",
          "Create an executive summary tab with three decision-ready insights.",
        ],
      },
      "Power BI": {
        weight: 20,
        category: "Visualisation",
        why: "Dashboards make trends and performance understandable to non-technical teams.",
        actions: [
          "Build a Power BI dashboard with a clear audience and business question.",
          "Add data preparation notes, DAX measures and key findings to GitHub.",
        ],
      },
      Python: {
        weight: 15,
        category: "Technical",
        why: "Python supports repeatable data cleaning, exploration and automation.",
        actions: [
          "Use pandas to clean and explore a public dataset.",
          "Document assumptions, quality checks and insights in a notebook.",
        ],
      },
      "Statistics & Insight": {
        weight: 10,
        category: "Analysis",
        why: "Analysts must distinguish useful evidence from noise and explain limitations.",
        actions: [
          "Add descriptive statistics and a justified comparison to a project.",
          "Explain uncertainty and limitations in plain business language.",
        ],
      },
      "Portfolio Storytelling": {
        weight: 15,
        category: "Communication",
        why: "Hiring teams need to see the problem, method, result and business value.",
        actions: [
          "Rewrite one project using Problem, Approach, Insight and Impact.",
          "Create a five-slide project story for a non-technical audience.",
        ],
      },
    },
  },
  "Data & AI Graduate Analyst": {
    title: "Data & AI Graduate Analyst",
    description:
      "Research emerging technologies, shape data and AI ideas, and communicate them as credible business propositions.",
    skills: {
      "Data Analytics": {
        weight: 15,
        category: "Analysis",
        why: "Strong ideas begin with structured analysis and defensible evidence.",
        actions: [
          "Analyse a dataset and connect each finding to a business decision.",
          "Summarise the analysis in one executive-ready page.",
        ],
      },
      "Generative AI": {
        weight: 15,
        category: "AI",
        why: "Graduate innovation roles use GenAI tools to explore and co-create concepts.",
        actions: [
          "Build a small GenAI workflow with documented prompts and human checks.",
          "Explain the use case, risks and measurable value without AI hype.",
        ],
      },
      "Research & Trends": {
        weight: 15,
        category: "Research",
        why: "Market, competitor and technology research helps teams find viable opportunities.",
        actions: [
          "Compare three current solutions using a consistent evaluation framework.",
          "Turn the findings into a recommendation with sources and limitations.",
        ],
      },
      "PowerPoint Storytelling": {
        weight: 15,
        category: "Communication",
        why: "Innovation only gains support when the idea is clear, visual and audience-aware.",
        actions: [
          "Create a five-slide story: problem, evidence, concept, value and next step.",
          "Practise presenting the recommendation in under three minutes.",
        ],
      },
      Excel: {
        weight: 10,
        category: "Technical",
        why: "Excel supports quick market analysis, modelling and structured comparisons.",
        actions: [
          "Build a competitor comparison model with transparent scoring.",
          "Use charts to show the two most important findings.",
        ],
      },
      Python: {
        weight: 10,
        category: "Technical",
        why: "Python helps graduates explore data and prototype repeatable analysis.",
        actions: [
          "Create a reproducible analysis notebook with clear outputs.",
          "Add data-quality checks and a concise conclusions section.",
        ],
      },
      SQL: {
        weight: 10,
        category: "Technical",
        why: "SQL provides direct access to structured business data.",
        actions: [
          "Answer five business questions using joins and aggregations.",
          "Validate query outputs and explain what the results mean.",
        ],
      },
      "Data Visualisation": {
        weight: 10,
        category: "Visualisation",
        why: "Good visuals make patterns clear without overwhelming the audience.",
        actions: [
          "Redesign one dashboard around a specific audience and decision.",
          "Remove visual noise and annotate the most important insight.",
        ],
      },
    },
  },
  "Business Analyst": {
    title: "Business Analyst",
    description:
      "Understand business needs, improve processes and help technical and operational teams deliver the right change.",
    skills: {
      "Requirements Analysis": {
        weight: 20,
        category: "Analysis",
        why: "Clear requirements align users, delivery teams and business outcomes.",
        actions: [
          "Write user stories and acceptance criteria for an existing project.",
          "Map each requirement to a user problem and success measure.",
        ],
      },
      "Process Mapping": {
        weight: 15,
        category: "Analysis",
        why: "Process maps reveal delays, hand-offs and improvement opportunities.",
        actions: [
          "Create current-state and future-state process maps.",
          "Highlight bottlenecks, owners and measurable improvements.",
        ],
      },
      SQL: {
        weight: 15,
        category: "Technical",
        why: "SQL helps analysts validate problems and measure outcomes with data.",
        actions: [
          "Query a business dataset to test a process-improvement hypothesis.",
          "Present the result with assumptions and a recommendation.",
        ],
      },
      Excel: {
        weight: 15,
        category: "Technical",
        why: "Excel is widely used for business analysis, modelling and reporting.",
        actions: [
          "Build a simple benefit and effort model for proposed changes.",
          "Create a clear summary for decision-makers.",
        ],
      },
      "Stakeholder Communication": {
        weight: 20,
        category: "Communication",
        why: "Business analysts translate between users, leaders and technical teams.",
        actions: [
          "Write the same project update for an executive and a developer.",
          "Prepare and deliver a concise requirements walkthrough.",
        ],
      },
      "Evidence-Based Projects": {
        weight: 15,
        category: "Portfolio",
        why: "A portfolio should prove structured thinking, not only list tools.",
        actions: [
          "Document one project from discovery through recommendation.",
          "Include evidence, trade-offs, acceptance criteria and outcomes.",
        ],
      },
    },
  },
};

export const defaultRole = "Data & AI Graduate Analyst";
