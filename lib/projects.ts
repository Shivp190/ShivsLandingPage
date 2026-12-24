export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  skills: string[]
  role: string
  status: string
  repo?: string
  problem: string[]
  decisions: { title: string; body: string }[]
  outcome: string[]
  limits: string[]
}

export const projects: Project[] = [
  {
    slug: "sales-analytics-platform",
    title: "Sales Analytics Platform",
    kind: "Personal project",
    summary:
      "A sales warehouse in five currencies, from raw files to KPI tables. I planted 3,147 bad records on purpose so the tests can check that each one is handled.",
    skills: ["Python", "PostgreSQL", "dbt", "SQL", "Docker"],
    role: "Solo project, from the data generator to the KPI tables",
    status: "Pipeline complete, Power BI report in progress",
    repo: "https://github.com/Shivp190/sales-analytics-platform",
    problem: [
      "A sales team wants to know what it earned, at what margin and from whom, compared with last year. That gets hard when customers change segment, supplier costs move, orders come in five currencies and some records arrive late or wrong.",
      "The sales data is simulated, so I could publish it and control exactly what was wrong with it. The exchange rates are real and come from a public API.",
    ],
    decisions: [
      {
        title: "Keep bad rows instead of filtering them out",
        body: "Rejected rows go to their own table with a reason. A silent filter hides how much data is bad, so a bug that rejects 30% looks the same as one that rejects 1%.",
      },
      {
        title: "Load new facts by arrival time, not order date",
        body: "Late records have old order dates. Filtering on order date would skip them, no test would fail, and the totals would be quietly low.",
      },
      {
        title: "Keep each customer's history",
        body: "An order counts under the segment the customer was in when the warehouse last checked before it, not the one they're in today. I rebuild that history month by month.",
      },
    ],
    outcome: [
      "The finished warehouse holds about 178,000 fact rows covering 44 months, with 397 dbt tests and 221 Python tests.",
      "One command builds all of it from an empty database.",
    ],
    limits: [
      "The sales are simulated, so the numbers in it say nothing about a real business.",
      "Customer changes are picked up at month end, so a mid-month change shows up a few weeks late.",
      "The Power BI report is set up but not finished.",
    ],
  },
  {
    slug: "clinic-reporting",
    title: "Clinic Reporting Platform",
    kind: "Work at Health and Hope Clinic",
    summary:
      "One consistent way to get a report at a nonprofit free clinic. Upper management uses three of the dashboards, and the same numbers go to the board and into grant reporting.",
    skills: ["SQL Server", "SSIS", "Power BI", "Python"],
    role: "Built the pipeline, the Power BI platform and the grant statistics",
    status: "In use",
    problem: [
      "When I started, reporting was disorganized, and collecting more data wasn't fixing it.",
    ],
    decisions: [
      {
        title: "Fix the process, not just add data",
        body: "I built a SQL Server and SSIS pipeline, so reports start from the same place.",
      },
      {
        title: "Use the same numbers for every audience",
        body: "Management dashboards, board reports and grant reporting share the same figures.",
      },
    ],
    outcome: [
      "Upper management uses three of the dashboards.",
      "The work has helped secure funding and improve patient throughput.",
    ],
    limits: [
      "The code and dashboards are private because they involve patient data, so there are no screenshots here. I'm happy to talk through how it works.",
    ],
  },
  {
    slug: "salivary-ph-study",
    title: "Salivary pH and Life Satisfaction",
    kind: "Research, paper under review",
    summary:
      "Analysis code for a study asking whether salivary pH and life satisfaction are related once you account for sleep and stress.",
    skills: ["Python", "SciPy", "Statistics"],
    role: "Co-author and lead data analyst, responsible for the statistics and figures",
    status: "Paper under review",
    repo: "https://github.com/Shivp190/SalivaStudyPublication",
    problem: [
      "Life satisfaction, sleep and stress tend to move together. If pH and life satisfaction look related, that could be a real link, or it could be sleep and stress showing up in both.",
    ],
    decisions: [
      {
        title: "Compare ranks, not raw scores",
        body: "Questionnaire totals are ordered scores, not exact measurements. Spearman correlation works on ranks and doesn't assume a straight line or a normal distribution.",
      },
      {
        title: "Control for sleep and stress",
        body: "A partial correlation removes the part of the relationship that sleep and stress explain.",
      },
      {
        title: "Check the math a second way",
        body: "The tests repeat the calculation using regression residuals. The two methods agree to 10 decimal places.",
      },
    ],
    outcome: [
      "The paper is under review, so I'm not sharing results until it's published.",
      "The code is public and runs on made-up sample data, so anyone can check the method.",
    ],
    limits: [
      "This kind of analysis can show a link but not a cause.",
      "Sleep, stress and life satisfaction are self-reported.",
      "Participant data is private and isn't in the repository.",
    ],
  },
]
