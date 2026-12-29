export const links = { email: "hosen69mansor@gmail.com", phone: "+972-50-365-0476", github: "https://github.com/hoseen25", linkedin: "https://linkedin.com/in/hoseen-mansour25" };
export const skills: Record<string, string> = {
  Languages: "Python (Pandas, NumPy), SQL, C, C++, Java, Bash",
  "Data and analytics": "Pandas, Matplotlib, SQL aggregation, ETL, trend and anomaly detection",
  Databases: "PostgreSQL, SQLite, SQLAlchemy",
  "Tools and infrastructure": "Git, Docker, Jenkins (Groovy), CI/CD, Pytest, Linux, Valgrind",
  "AI and agentic tools": "GitHub Copilot, Cursor, Groq LLM API, PydanticAI, prompt engineering",
  Cloud: "AWS fundamentals (coursework)",
};
export type Project = { name: string; kind: "data" | "systems"; text: string; he: string; tech: string; repo: string };
export const projects: Project[] = [
  { name: "Data Copilot", kind: "data", repo: "Data-Copilot---AutonomousAI-Data-Analyst", tech: "Python, PydanticAI, PostgreSQL, Docker, Groq", he: "סוכן שהופך שאלות בשפה טבעית לניתוח ב-SQL וב-Python, מריץ אותו בסביבת Docker מבודדת ומתקן את עצמו לפי שגיאות.", text: "An agent that turns plain-language questions into SQL and Python analysis, runs them in an isolated Docker sandbox and corrects itself from query and runtime errors." },
  { name: "Real-time crypto analytics API", kind: "data", repo: "crypto-analytics-api", tech: "Python, FastAPI, PostgreSQL, SQLAlchemy", he: "תהליכי רקע קולטים נתוני שוק חיים, ושאילתות SQL מחשבות נפח וממוצעים נעים, עם ניסיונות חוזרים במקרה של הגבלת קצב.", text: "Background workers ingest live market data; SQL aggregations serve rolling volume and moving averages, with retry and backoff for rate limits." },
  { name: "Network simulator and log analysis engine", kind: "systems", repo: "Multi-Threaded-Simulator-Log-Analysis-Engine", tech: "C++, Python, SQL, Linux, Valgrind", he: "סימולטור מרובה threads ב-C++ עם ETL ב-Python ללוגים. race conditions ודליפות זיכרון אותרו ותוקנו בעזרת Valgrind.", text: "A multithreaded C++ simulator with a Python ETL pipeline for its logs. Race conditions and memory leaks diagnosed and fixed with Valgrind." },
  { name: "CI/CD automation pipeline", kind: "systems", repo: "Automated-Testing-CICD-Pipeline", tech: "Jenkins, Groovy, Pytest, Bash", he: "pipeline ב-Jenkins שמכין את הסביבה, מריץ pylint ו-pytest ומשמש שער לפני פריסה.", text: "A Jenkins pipeline that sets up the environment, runs pylint and pytest, and gates deployment." },
  { name: "Kanban board system", kind: "systems", repo: "KanbanBoardSystem", tech: "Java, JavaFX, SQLite", he: "לוח Kanban שולחני בארכיטקטורת N-tier עם תבניות Factory ו-Observer.", text: "A desktop Kanban board with an N-tier architecture and Factory and Observer patterns." },
];
export const experience = [
  ["2026", "Program participant, Kav Mashve", "Selected for a competitive leadership program on communication in global teams."],
  ["2024 – present", "Academic mentor, Irtiqa (volunteer)", "Academic guidance and study support for high-school students."],
  ["2023 – 2024", "Shift manager, McDonald’s, Ben Gurion Airport", "Led shift teams in a time-critical environment and resolved service incidents under peak demand."],
];
export const skillNames: Record<string, string> = { Languages: "שפות", "Data and analytics": "נתונים וניתוח", Databases: "בסיסי נתונים", "Tools and infrastructure": "כלים ותשתיות", "AI and agentic tools": "כלי AI וסוכנים", Cloud: "ענן" };
export const experienceHe = [
  ["2026", "משתתף בתוכנית, קו משווה", "נבחרתי לתוכנית מנהיגות תחרותית בנושא תקשורת בצוותים גלובליים."],
  ["2024 – היום", "חונך אקדמי, Irtiqa (התנדבות)", "ליווי לימודי ותמיכה בתלמידי תיכון."],
  ["2023 – 2024", "מנהל משמרת, McDonald’s, נמל התעופה בן גוריון", "הובלת צוותי משמרת בסביבה לחוצה ופתרון תקלות שירות בשעות עומס."],
];
