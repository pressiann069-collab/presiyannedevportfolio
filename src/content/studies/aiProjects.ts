import type { StudyPage } from "./solBor";

// Sources: the three SoftUni AI course projects (PDFs): AI Automation (Jun 2026),
// AI Privacy, Security and Regulations (Jun 2026), Prompt Engineering (Apr 2026).

/* ───────────────────────────── AI Automation ───────────────────────────── */

const automationEn: StudyPage = {
  eyebrow: "AI Automation · Practical Course Project",
  subtitle:
    "Six hands-on automations, from an email-to-spreadsheet workflow with ChatGPT and Claude connectors to an n8n agent and a no-code app. Every workflow ends with a person reviewing the draft before anything goes out.",
  status:
    "SoftUni course project (June 2026). Workflows were built and tested on demo data for a fictional company, NovaFlow Digital; no production deployment or business results are claimed.",
  meta: [
    ["Role", "Workflow design, prompts, testing"],
    ["Tools", "ChatGPT / Claude connectors, Gmail, Google Sheets, Gemini, Zapier, n8n, Bolt.new"],
    ["Scope", "6 tasks · agents, connectors, Google, Zapier, n8n, no-code"],
    ["Course", "AI Automation · SoftUni · Jun 2026"],
  ],
  tags: ["AI agents", "App connectors", "Zapier Chatbots", "n8n", "Bolt.new", "Human in the loop"],
  headline: [],
  links: [["Open the live app (Bolt.new)", "https://linkedin-post-genera-o1fp.bolt.host"]],
  sections: [
    {
      label: "01 · AI Agents",
      title: "Assistant or agent: who decides the next step",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "AI assistant",
              items: [
                "Works from the user's commands and prompts",
                "Performs a specific, defined action",
                "Example: ChatGPT summarises an email when asked",
              ],
            },
            {
              title: "AI agent",
              items: [
                "Plans and carries out a series of actions towards a goal on its own",
                "Example: an email-marketing agent tracks new sign-ups, segments users, picks the right automation, sends different emails based on behaviour and analyses the results",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "02 · App Connectors · Claude & ChatGPT",
      title: "From a client email to a reviewed draft reply",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Input",
              v: "Client emails in Gmail: name and email, subject, the inquiry, product or service, date received and attachments.",
            },
            {
              k: "Company (demo)",
              v: "NovaFlow Digital, a fictional company used for the test data.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Gmail", body: "A new client email arrives" },
            { title: "ChatGPT / Claude", body: "Extracts structured data from the email" },
            { title: "Google Sheets", body: "The data is written as a new row" },
            { title: "AI", body: "Writes a personalised reply" },
            { title: "Gmail Draft", body: "The reply is saved as a draft, not sent" },
            {
              title: "Human review",
              body: "Checks facts, tone and next step, then sends manually",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Risks",
              items: [
                "The inquiry is misunderstood",
                "Inaccurate AI-generated information",
                "API delays, errors or authentication problems",
                "Missing data or an unexpected document format",
                "The wrong tone, or unlawful processing of personal data",
              ],
            },
            {
              title: "Mitigations",
              items: [
                "Human review before sending",
                "Predefined categories",
                "A limited company knowledge base",
                "Automatic retries and alerts on errors",
              ],
            },
          ],
        },
        {
          t: "keyValue",
          title: "Prompt 1 · Analyse the email",
          rows: [
            {
              k: "Rule",
              v: "Extract only what is actually in the email. If a field is missing, write “Not specified”. Don't invent data.",
            },
            {
              k: "Fields",
              v: "Date · client · company · email · phone · subject · category · urgency (+ one-line reason) · main question · next action · status (default “New”)",
            },
            {
              k: "Categories",
              v: "Sale · price inquiry · technical issue · complaint · general question · urgent case",
            },
            {
              k: "Output",
              v: "A readable analysis, then one CSV row with every value in double quotes, ready for Google Sheets, and no extra text.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Prompt 2 · Draft the reply from the sheet",
          rows: [
            {
              k: "Source",
              v: "The first row with status “New”. If there is none, no draft is created and a short message says so.",
            },
            {
              k: "Content",
              v: "Address the client by name, thank them, show the main question was understood, propose the next step from the sheet and offer a free 30-minute online consultation.",
            },
            {
              k: "Guardrails",
              v: "Nothing outside the sheet or company info, no final price, deadline or result promised, 120–180 words, professional and friendly.",
            },
            {
              k: "Delivery",
              v: "Created only as a Gmail Draft for human review. Never sent automatically.",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Google Automation · Gemini in Gmail",
      title: "A long email turned into deadlines and next steps",
      blocks: [
        {
          t: "p",
          text: "I used Gemini inside Gmail on a long email with a practical test task. The prompt asked for a short, structured summary: the key information, every deadline, the actions expected from me and the recommended next steps, without adding anything that wasn't in the email.",
        },
      ],
    },
    {
      label: "04 · Zapier Chatbots",
      title: "An SEO helper for people new to SEO",
      blocks: [
        {
          t: "p",
          text: "I built an SEO assistant in Zapier Chatbots with set instructions and a knowledge base. It answers basic website-optimisation questions for users with limited SEO knowledge.",
        },
        {
          t: "list",
          items: [
            "Test 1: “What is SEO?”",
            "Test 2: “How can I improve my website's Google ranking?”",
            "Test 3: “What are three basic SEO best practices?”",
          ],
        },
      ],
    },
    {
      label: "05 · Agent Workflows · n8n",
      title: "From an email to a LinkedIn draft in Google Docs",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Gmail trigger", body: "A new email starts the workflow" },
            { title: "AI Agent", body: "Google Gemini Chat Model analyses the content" },
            { title: "LinkedIn post", body: "The agent writes a professional post" },
            { title: "Google Docs", body: "Saved as a draft for human review and editing" },
          ],
        },
      ],
    },
    {
      label: "06 · No-Code Software",
      title: "LinkedIn Post Generator, built with Bolt.new",
      blocks: [
        {
          t: "p",
          text: "A front-end app where the user enters a topic, target audience, tone (Professional, Friendly, Inspirational) and length (Short, Medium, Long), then gets a sample LinkedIn post in a styled card. Built with React and Tailwind CSS, responsive, blue and white UI.",
        },
        {
          t: "callout",
          label: "Honest scope",
          text: "A front-end prototype with no database and no real AI API: the post is generated by predefined JavaScript logic from the form values, as the prompt specified.",
        },
      ],
    },
  ],
  closingTitle: "Need repetitive work automated, with a person still in control?",
  closing:
    "Every workflow here drafts, sorts or summarises, and a person approves the result before it reaches a client.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Project (PDF)",
};

const automationBg: StudyPage = {
  eyebrow: "AI Automation · Практически курсов проект",
  subtitle:
    "Шест практически автоматизации: от workflow с ChatGPT и Claude конектори, който превръща имейл в ред в таблица, до n8n агент и приложение без код. Всеки процес завършва с човек, който преглежда черновата, преди нещо да бъде изпратено.",
  status:
    "Курсов проект в SoftUni (юни 2026). Процесите са изградени и тествани с демо данни за измислената компания NovaFlow Digital; не се твърди реално внедряване или бизнес резултати.",
  meta: [
    ["Роля", "Дизайн на процеси, промптове, тестване"],
    [
      "Инструменти",
      "ChatGPT / Claude конектори, Gmail, Google Sheets, Gemini, Zapier, n8n, Bolt.new",
    ],
    ["Обхват", "6 задачи · агенти, конектори, Google, Zapier, n8n, без код"],
    ["Курс", "AI Automation · SoftUni · юни 2026"],
  ],
  tags: ["AI агенти", "App конектори", "Zapier Chatbots", "n8n", "Bolt.new", "Човешки контрол"],
  headline: [],
  links: [["Отвори приложението (Bolt.new)", "https://linkedin-post-genera-o1fp.bolt.host"]],
  sections: [
    {
      label: "01 · AI агенти",
      title: "Асистент или агент: кой решава следващата стъпка",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "AI асистент",
              items: [
                "Работи по команди и промптове от потребителя",
                "Изпълнява конкретно определено действие",
                "Пример: ChatGPT обобщава имейл, когато го помолиш",
              ],
            },
            {
              title: "AI агент",
              items: [
                "Сам планира и изпълнява поредица от действия към поставена цел",
                "Пример: агент за имейл маркетинг следи новите регистрации, сегментира потребителите, избира подходящата автоматизация, изпраща различни имейли според поведението и анализира резултатите",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "02 · App конектори · Claude и ChatGPT",
      title: "От клиентски имейл до проверена чернова на отговор",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Входни данни",
              v: "Клиентски имейли в Gmail: име и имейл, тема, запитване, продукт или услуга, дата на получаване и прикачени файлове.",
            },
            {
              k: "Компания (демо)",
              v: "NovaFlow Digital, измислена компания за тестовите данни.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Gmail", body: "Пристига нов клиентски имейл" },
            { title: "ChatGPT / Claude", body: "Извлича структурирани данни от имейла" },
            { title: "Google Sheets", body: "Данните се записват като нов ред" },
            { title: "AI", body: "Пише персонализиран отговор" },
            { title: "Gmail Draft", body: "Отговорът се запазва като чернова, не се изпраща" },
            {
              title: "Човешки преглед",
              body: "Проверка на факти, тон и следваща стъпка, после ръчно изпращане",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Рискове",
              items: [
                "Неправилно разбрано запитване",
                "Неточна информация, генерирана от AI",
                "Забавяне, грешки или проблеми с автентикацията при API",
                "Липсващи данни или неочакван формат на документ",
                "Неподходящ тон или неправомерна обработка на лични данни",
              ],
            },
            {
              title: "Мерки",
              items: [
                "Човешка проверка преди изпращане",
                "Предварително зададени категории",
                "Ограничена фирмена база знания",
                "Автоматични повторни опити и известяване при грешка",
              ],
            },
          ],
        },
        {
          t: "keyValue",
          title: "Промпт 1 · Анализ на имейла",
          rows: [
            {
              k: "Правило",
              v: "Извлича се само реално присъстващата информация. Ако поле липсва: „Не е посочено“. Без измислени данни.",
            },
            {
              k: "Полета",
              v: "Дата · клиент · компания · имейл · телефон · тема · категория · спешност (+ причина в едно изречение) · основен въпрос · следващо действие · статус (по подразбиране „Ново“)",
            },
            {
              k: "Категории",
              v: "Продажба · запитване за цена · технически проблем · рекламация · общ въпрос · спешен случай",
            },
            {
              k: "Изход",
              v: "Четим анализ, после един CSV ред с всяка стойност в двойни кавички, готов за Google Sheets, без допълнителен текст.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Промпт 2 · Чернова на отговор от таблицата",
          rows: [
            {
              k: "Източник",
              v: "Първият ред със статус „Ново“. Ако няма такъв, не се създава чернова, а се връща кратко съобщение.",
            },
            {
              k: "Съдържание",
              v: "Обръщение по име, благодарност, показано разбиране на основния въпрос, следваща стъпка от таблицата и безплатна 30-минутна онлайн консултация.",
            },
            {
              k: "Ограничения",
              v: "Нищо извън таблицата и фирмената информация, без обещана крайна цена, срок или резултат, 120–180 думи, професионален и приятелски тон.",
            },
            {
              k: "Изпращане",
              v: "Само като Gmail Draft за човешка проверка. Никога автоматично.",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Google автоматизация · Gemini в Gmail",
      title: "Дълъг имейл, превърнат в срокове и следващи стъпки",
      blocks: [
        {
          t: "p",
          text: "Използвах Gemini в Gmail върху дълъг имейл с практическа задача. Промптът искаше кратко структурирано резюме: най-важната информация, всички крайни срокове, очакваните от мен действия и препоръчителните следващи стъпки, без нищо, което го няма в имейла.",
        },
      ],
    },
    {
      label: "04 · Zapier Chatbots",
      title: "SEO помощник за хора, които тепърва започват",
      blocks: [
        {
          t: "p",
          text: "Създадох SEO асистент в Zapier Chatbots с предварително зададени инструкции и база знания. Отговаря на основни въпроси за оптимизация на сайтове за потребители с ограничени SEO познания.",
        },
        {
          t: "list",
          items: [
            "Тест 1: „What is SEO?“",
            "Тест 2: „How can I improve my website's Google ranking?“",
            "Тест 3: „What are three basic SEO best practices?“",
          ],
        },
      ],
    },
    {
      label: "05 · Agent workflows · n8n",
      title: "От имейл до LinkedIn чернова в Google Docs",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Gmail тригер", body: "Нов имейл стартира процеса" },
            { title: "AI Agent", body: "Google Gemini Chat Model анализира съдържанието" },
            { title: "LinkedIn публикация", body: "Агентът пише професионален пост" },
            { title: "Google Docs", body: "Записва се като чернова за човешки преглед и редакция" },
          ],
        },
      ],
    },
    {
      label: "06 · Софтуер без код",
      title: "LinkedIn Post Generator, направен с Bolt.new",
      blocks: [
        {
          t: "p",
          text: "Front-end приложение: потребителят въвежда тема, целева аудитория, тон (Professional, Friendly, Inspirational) и дължина (Short, Medium, Long) и получава примерен LinkedIn пост в стилизирана карта. React и Tailwind CSS, responsive, синьо-бял интерфейс.",
        },
        {
          t: "callout",
          label: "Честен обхват",
          text: "Front-end прототип без база данни и без реален AI API: постът се генерира от предварително зададена JavaScript логика по стойностите от формата, както изисква промптът.",
        },
      ],
    },
  ],
  closingTitle: "Искате да автоматизирате повтаряща се работа, но човек да остане в контрол?",
  closing:
    "Всеки процес тук прави чернова, подрежда или обобщава, а човек одобрява резултата, преди да стигне до клиент.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж целия проект (PDF)",
};

/* ──────────────────── AI Privacy, Security and Regulations ──────────────────── */

const privacyEn: StudyPage = {
  eyebrow: "AI Privacy, Security & Regulations · Practical Course Project",
  subtitle:
    "An EU AI Act, GDPR and ethics assessment of a CV-screening system, plus a bias analysis of an image model: risk class, personal data, DPIA, a legal risk register and human oversight.",
  status:
    "SoftUni AI course project (June 2026). TalentMatch AI is a hypothetical system designed for the exercise; this is an educational analysis, not legal advice.",
  meta: [
    ["Role", "Analyst: risk classification, ethics, data protection, legal risks"],
    ["Frameworks", "EU AI Act · GDPR · DPIA"],
    ["Scope", "2 analyses · CV screening + biased image model"],
    ["Course", "AI Privacy, Security and Regulations · SoftUni AI · Jun 2026"],
  ],
  tags: ["EU AI Act", "GDPR", "DPIA", "Bias & fairness", "Human oversight", "Risk register"],
  headline: [
    {
      value: "High risk",
      label: "TalentMatch AI under the EU AI Act: it evaluates job candidates",
    },
    {
      value: "DPIA",
      label: "Needed before deployment: systematic evaluation with significant impact",
    },
  ],
  sections: [
    {
      label: "01 · The System",
      title: "TalentMatch AI: a first-pass CV screener",
      blocks: [
        {
          t: "p",
          text: "TalentMatch AI helps employers and HR specialists with the first screening of candidates. It compares a CV's education, experience, skills, certificates and languages with the role's requirements, produces a Match Score from 0 to 100 and ranks candidates by relevance. It only supports the decision: the final call is made by an HR specialist.",
        },
        {
          t: "flow",
          items: [
            { title: "Candidate → CV" },
            { title: "TalentMatch AI", body: "Match Score + explanation" },
            { title: "HR review" },
            { title: "Interview decision" },
            { title: "Monitoring & feedback" },
            { title: "System improvement" },
          ],
        },
      ],
    },
    {
      label: "02 · EU AI Act Risk Class",
      title: "Not prohibited, but high-risk",
      blocks: [
        {
          t: "callout",
          label: "Category · High risk",
          text: "It analyses and scores job candidates, and its output can significantly affect their career opportunities. That calls for stronger risk management, data governance, transparency, documentation and effective human oversight.",
        },
        {
          t: "list",
          items: [
            "Wrong scoring or ranking of a candidate",
            "Bias in the data or the model",
            "Potential discrimination",
            "Processing of personal data",
            "Over-reliance on the automatic score",
          ],
        },
      ],
    },
    {
      label: "03 · Human Oversight",
      title: "A score is a recommendation, never an automatic rejection",
      blocks: [
        {
          t: "p",
          text: "HR must see the main factors behind a score, check the original CV, override the recommendation and ask for a second review for atypical careers, foreign qualifications or career breaks.",
        },
        {
          t: "table",
          head: ["Example · Match Score 48/100", "Score"],
          rows: [
            ["Professional experience", "55%"],
            ["Skills", "70%"],
            ["Education", "65%"],
            ["Language skills", "30%"],
            ["AI recommendation", "Human review needed"],
          ],
        },
        {
          t: "p",
          text: "A low score on one component, such as language, doesn't rule out a candidate who may fit the role after an HR review.",
        },
      ],
    },
    {
      label: "04 · Ethics",
      title: "Where a screening model can be unfair",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Bias in data and model",
              body: "Historical hiring data carries human bias: if a role mostly went to men, the model can repeat that. Bias can also hit age, education, nationality or career gaps, so data must be representative and the model checked regularly.",
            },
            {
              title: "Transparency",
              body: "Candidates are told AI is involved. HR sees the factors, not just “62/100”: experience 70%, skills 85%, education 75%, languages 40%.",
            },
            {
              title: "Privacy",
              body: "CVs can leak or be reused for another purpose. Data minimisation: process only what is needed to judge professional fit.",
            },
            {
              title: "Impact on groups",
              body: "Non-traditional careers, foreign education or career breaks can be scored inaccurately, so the AI score can't be the only factor.",
            },
            {
              title: "Proxy discrimination",
              body: "Even without gender, age or ethnicity, postcode, career gaps, certain schools, language patterns or work history can correlate with them and must be analysed.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Personal Data & GDPR",
      title: "Only what is needed, for one purpose, for a set time",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "Processed",
              items: [
                "Name and contact details",
                "Education, qualifications, certificates",
                "Experience and professional skills",
                "Language skills",
                "Location, when needed",
                "CV and cover letter",
              ],
            },
            {
              title: "Excluded from AI analysis",
              items: [
                "Photo",
                "Marital status",
                "Date of birth",
                "Sensitive traits not needed for the lawful purpose",
              ],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Purpose limitation",
              v: "Used only for this recruitment, not for other incompatible purposes without a legal basis.",
            },
            {
              k: "Legal basis",
              v: "Steps taken at the candidate's request before a possible contract; legitimate interest for other operations where not overridden by the candidate's rights. Using AI is not a legal basis in itself.",
            },
            {
              k: "DPIA",
              v: "Required before deployment: it assesses necessity and purpose, the data used, the risks to candidates, their likelihood and impact, and the mitigations.",
            },
            {
              k: "Storage limitation",
              v: "Kept for a set, justified period after the process, then deleted or anonymised.",
            },
            {
              k: "Access control",
              v: "Authorised HR staff and admins only: role-based access, MFA, encryption and audit logs.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Legal Risk Register",
      title: "Each risk with likelihood, impact, prevention and response",
      blocks: [
        {
          t: "table",
          head: ["Risk", "Likelihood", "Impact", "Prevention", "Response"],
          rows: [
            [
              "AI error",
              "Medium",
              "High",
              "Human review, accuracy tests, logs",
              "Re-review; for a systemic issue, temporarily limit the system",
            ],
            [
              "Discrimination",
              "Medium",
              "Very high",
              "Representative data, bias tests, removing unneeded traits",
              "Review affected decisions, correct and retest the model",
            ],
            [
              "IP infringement",
              "Low–medium",
              "Medium–high",
              "Check licences and the origin of datasets and software",
              "Stop using the disputed material, legal review, replace it",
            ],
            [
              "Lack of transparency",
              "Medium",
              "High",
              "AI notice, explainable scores, a clear privacy policy",
              "Fix procedures, give information and a human review",
            ],
            [
              "Data breach / unauthorised access",
              "Low–medium",
              "High",
              "Encryption, access control, MFA, audit logs, security testing",
              "Limit access, investigate, contain, notify parties and authorities where the law requires",
            ],
          ],
        },
      ],
    },
    {
      label: "07 · Rights & Monitoring",
      title: "Deployed is not done",
      blocks: [
        {
          t: "list",
          items: [
            "Candidates are told AI is used and what its role is",
            "They get understandable information on how they were assessed, where applicable",
            "They can ask for a human review and raise concerns",
          ],
        },
        {
          t: "p",
          text: "Monitor overall accuracy, false positives and false negatives, performance gaps between groups, unexpected ranking patterns and complaints from candidates or HR.",
        },
        {
          t: "flow",
          items: [
            { title: "Monitor" },
            { title: "Investigate" },
            { title: "Limit if needed" },
            { title: "Correct" },
            { title: "Retest" },
            { title: "Redeploy" },
          ],
        },
      ],
    },
    {
      label: "08 · Part 2 · A Biased Image Model",
      title: "Misclassifies ethnic groups, scores men higher, never tested for bias",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Ethnic bias",
              body: "It doesn't work equally well for everyone, likely because some groups are under-represented in the training data.",
            },
            {
              title: "Gender bias",
              body: "Higher scores for men than women can lead to unfair treatment.",
            },
            {
              title: "No bias testing",
              body: "Problems in the data or algorithm stayed unnoticed before use.",
            },
            {
              title: "Transparency",
              body: "Without disclosing known accuracy gaps, results look fully objective when they aren't.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Measure 1 · Balance the training data",
              items: [
                "Check how well each gender and ethnic group is represented",
                "Add quality data for under-represented groups",
                "Retrain and check that accuracy gaps shrink",
              ],
            },
            {
              title: "Measure 2 · Mandatory bias testing & monitoring",
              items: [
                "Test each demographic group before deployment: accuracy, error rate, false positives and negatives",
                "Report results per group, not just one overall accuracy",
                "Keep testing after launch; correct and retest on significant gaps",
              ],
            },
          ],
        },
        {
          t: "table",
          head: ["Legal risk", "Why"],
          rows: [
            [
              "Discrimination",
              "Different results by gender and ethnicity, worst when used for decisions about people.",
            ],
            [
              "Data protection",
              "Images of people are personal data and may become biometric data: purpose, legal basis and security are needed.",
            ],
            ["Transparency", "Users must know about the AI and its limitations."],
            [
              "Liability for harm",
              "A wrong or biased output that harms someone raises the liability of whoever builds or uses the system.",
            ],
            [
              "AI regulatory compliance",
              "In regulated areas, missing bias tests, risk management, documentation and oversight can be a violation.",
            ],
          ],
        },
      ],
    },
  ],
  closingTitle: "TalentMatch AI should support decisions, not replace human judgement.",
  closing:
    "Its value comes from faster screening used within a balance of efficiency, fairness, privacy, transparency, accountability and effective human oversight.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Project (PDF)",
};

const privacyBg: StudyPage = {
  eyebrow: "AI поверителност, сигурност и регулации · Практически курсов проект",
  subtitle:
    "Оценка по EU AI Act, GDPR и етика на система за подбор по CV, плюс анализ на пристрастен модел за изображения: рисков клас, лични данни, DPIA, регистър на правните рискове и човешки надзор.",
  status:
    "Курсов проект в SoftUni AI (юни 2026). TalentMatch AI е хипотетична система, създадена за упражнението; това е учебен анализ, а не правен съвет.",
  meta: [
    ["Роля", "Анализатор: рисков клас, етика, защита на данните, правни рискове"],
    ["Рамки", "EU AI Act · GDPR · DPIA"],
    ["Обхват", "2 анализа · подбор по CV + пристрастен модел"],
    ["Курс", "AI Privacy, Security and Regulations · SoftUni AI · юни 2026"],
  ],
  tags: [
    "EU AI Act",
    "GDPR",
    "DPIA",
    "Пристрастия и справедливост",
    "Човешки надзор",
    "Регистър на рисковете",
  ],
  headline: [
    { value: "Висок риск", label: "TalentMatch AI по EU AI Act: оценява кандидати за работа" },
    {
      value: "DPIA",
      label: "Нужна преди внедряване: системно оценяване със съществено въздействие",
    },
  ],
  sections: [
    {
      label: "01 · Системата",
      title: "TalentMatch AI: първоначален подбор по CV",
      blocks: [
        {
          t: "p",
          text: "TalentMatch AI помага на работодатели и HR специалисти при първоначалния подбор. Сравнява образованието, опита, уменията, сертификатите и езиците в CV-то с изискванията на позицията, дава Match Score от 0 до 100 и подрежда кандидатите по релевантност. Само подпомага решението: окончателното решение е на HR специалиста.",
        },
        {
          t: "flow",
          items: [
            { title: "Кандидат → CV" },
            { title: "TalentMatch AI", body: "Match Score + обяснение" },
            { title: "HR преглед" },
            { title: "Решение за интервю" },
            { title: "Наблюдение и обратна връзка" },
            { title: "Подобряване на системата" },
          ],
        },
      ],
    },
    {
      label: "02 · Рисков клас по EU AI Act",
      title: "Не е забранена, но е високорискова",
      blocks: [
        {
          t: "callout",
          label: "Категория · Висок риск",
          text: "Анализира и оценява кандидати за работа, а резултатът ѝ може съществено да повлияе на професионалните им възможности. Това изисква засилено управление на риска и данните, прозрачност, документация и ефективен човешки надзор.",
        },
        {
          t: "list",
          items: [
            "Неправилно оценяване или класиране на кандидат",
            "Пристрастия в данните или модела",
            "Потенциална дискриминация",
            "Обработване на лични данни",
            "Прекомерно разчитане на автоматичната оценка",
          ],
        },
      ],
    },
    {
      label: "03 · Човешки надзор",
      title: "Оценката е препоръка, никога автоматичен отказ",
      blocks: [
        {
          t: "p",
          text: "HR трябва да вижда основните фактори зад оценката, да проверява оригиналното CV, да може да отхвърли препоръката и да поиска допълнителен преглед при нетипичен професионален път, чуждестранна квалификация или прекъсване в кариерата.",
        },
        {
          t: "table",
          head: ["Пример · Match Score 48/100", "Оценка"],
          rows: [
            ["Професионален опит", "55%"],
            ["Умения", "70%"],
            ["Образование", "65%"],
            ["Езикови компетенции", "30%"],
            ["AI препоръка", "Необходим е човешки преглед"],
          ],
        },
        {
          t: "p",
          text: "Нисък резултат по един компонент, например език, не изключва кандидат, който може да е подходящ след преглед от HR.",
        },
      ],
    },
    {
      label: "04 · Етика",
      title: "Къде един модел за подбор може да е несправедлив",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Пристрастия в данните и модела",
              body: "Историческите данни носят човешки пристрастия: ако позицията е давана предимно на мъже, моделът може да го повтори. Пристрастия може да има и по възраст, образование, националност или прекъсвания в опита, затова данните трябва да са представителни, а моделът да се проверява редовно.",
            },
            {
              title: "Прозрачност",
              body: "Кандидатите знаят, че участва AI. HR вижда факторите, не само „62/100“: опит 70%, умения 85%, образование 75%, езици 40%.",
            },
            {
              title: "Поверителност",
              body: "CV-тата могат да изтекат или да се използват за друга цел. Минимизиране на данните: само това, което е нужно за професионалната пригодност.",
            },
            {
              title: "Въздействие върху групи",
              body: "Нетрадиционен път, чуждестранно образование или прекъсвания могат да бъдат оценени неточно, затова AI оценката не може да е единственият фактор.",
            },
            {
              title: "Прикрита (proxy) дискриминация",
              body: "Дори без пол, възраст или етнос, пощенски код, прекъсвания в кариерата, определени училища, езикови особености или трудова история могат да корелират с тях и трябва да се анализират.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Лични данни и GDPR",
      title: "Само необходимото, за една цел, за определен срок",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "Обработват се",
              items: [
                "Име и контактни данни",
                "Образование, квалификации, сертификати",
                "Опит и професионални умения",
                "Езикови компетенции",
                "Местоположение, когато е нужно",
                "CV и мотивационно писмо",
              ],
            },
            {
              title: "Изключени от AI анализа",
              items: [
                "Снимка",
                "Семейно положение",
                "Дата на раждане",
                "Чувствителни характеристики, ненужни за законната цел",
              ],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Ограничение на целта",
              v: "Само за този подбор, не за други несъвместими цели без правно основание.",
            },
            {
              k: "Правно основание",
              v: "Стъпки по искане на кандидата преди евентуален договор; легитимен интерес за други операции, ако не е надделян от правата на кандидата. Използването на AI само по себе си не е правно основание.",
            },
            {
              k: "DPIA",
              v: "Нужна преди внедряване: оценява необходимостта и целта, използваните данни, рисковете за кандидатите, тяхната вероятност и въздействие и мерките.",
            },
            {
              k: "Ограничаване на съхранението",
              v: "Пазят се определен, обоснован срок след процеса, после се изтриват или анонимизират.",
            },
            {
              k: "Контрол на достъпа",
              v: "Само оправомощени HR служители и администратори: достъп по роля, MFA, криптиране и audit logs.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Регистър на правните рискове",
      title: "Всеки риск с вероятност, въздействие, превенция и реакция",
      blocks: [
        {
          t: "table",
          head: ["Риск", "Вероятност", "Въздействие", "Превенция", "Реакция"],
          rows: [
            [
              "Грешка на AI",
              "Средна",
              "Високо",
              "Човешки преглед, тестове за точност, логове",
              "Повторен преглед; при системен проблем временно ограничаване",
            ],
            [
              "Дискриминация",
              "Средна",
              "Много високо",
              "Представителни данни, тестове за bias, премахване на ненужни характеристики",
              "Проверка на засегнатите решения, корекция и повторно тестване",
            ],
            [
              "Нарушение на интелектуална собственост",
              "Ниска–средна",
              "Средно–високо",
              "Проверка на лицензи и произход на данни и софтуер",
              "Спиране на спорния материал, правна проверка, замяна",
            ],
            [
              "Липса на прозрачност",
              "Средна",
              "Високо",
              "Уведомяване за AI, обясними оценки, ясна политика за поверителност",
              "Корекция на процедурите, информация и човешки преглед",
            ],
            [
              "Пробив / неоторизиран достъп",
              "Ниска–средна",
              "Високо",
              "Криптиране, контрол на достъпа, MFA, audit logs, тестове за сигурност",
              "Ограничаване на достъпа, разследване, уведомяване на страни и органи, когато законът изисква",
            ],
          ],
        },
      ],
    },
    {
      label: "07 · Права и наблюдение",
      title: "Внедрено не значи приключено",
      blocks: [
        {
          t: "list",
          items: [
            "Кандидатите знаят, че се използва AI и каква е ролята му",
            "Получават разбираема информация как е оценена кандидатурата им, когато е приложимо",
            "Могат да поискат преглед от човек и да изразят опасения",
          ],
        },
        {
          t: "p",
          text: "Следят се общата точност, false positives и false negatives, разликите между групите, неочакваните модели на класиране и оплакванията от кандидати или HR.",
        },
        {
          t: "flow",
          items: [
            { title: "Наблюдение" },
            { title: "Разследване" },
            { title: "Ограничаване при нужда" },
            { title: "Корекция" },
            { title: "Повторен тест" },
            { title: "Ново внедряване" },
          ],
        },
      ],
    },
    {
      label: "08 · Част 2 · Пристрастен модел за изображения",
      title: "Греши при етнически групи, оценява мъжете по-високо, без тест за bias",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Етнически пристрастия",
              body: "Не работи еднакво надеждно за всички, вероятно заради недостатъчно представени групи в данните.",
            },
            {
              title: "Пристрастия по пол",
              body: "По-високите оценки за мъже могат да доведат до несправедливо третиране.",
            },
            {
              title: "Без тест за bias",
              body: "Проблемите в данните или алгоритъма остават незабелязани преди употреба.",
            },
            {
              title: "Прозрачност",
              body: "Без разкриване на известните разлики в точността резултатите изглеждат напълно обективни, а не са.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Мярка 1 · Балансиране на данните",
              items: [
                "Проверка доколко е представен всеки пол и всяка етническа група",
                "Добавяне на качествени данни за недостатъчно представените групи",
                "Повторно обучение и проверка дали разликите в точността намаляват",
              ],
            },
            {
              title: "Мярка 2 · Задължителни тестове и мониторинг",
              items: [
                "Тест за всяка демографска група преди внедряване: точност, грешки, false positives и negatives",
                "Резултати по групи, а не само една обща точност",
                "Тестване и след старта; корекция и нов тест при съществени разлики",
              ],
            },
          ],
        },
        {
          t: "table",
          head: ["Правен риск", "Защо"],
          rows: [
            [
              "Дискриминация",
              "Различни резултати по пол и етнос, най-сериозно при решения за хора.",
            ],
            [
              "Защита на данните",
              "Изображенията на хора са лични данни и може да станат биометрични: нужни са цел, основание и сигурност.",
            ],
            ["Прозрачност", "Потребителите трябва да знаят за AI и ограниченията му."],
            [
              "Отговорност за вреди",
              "Грешна или пристрастна оценка, причинила вреда, повдига въпроса за отговорността на разработчика или ползвателя.",
            ],
            [
              "Регулаторно съответствие",
              "В регулирани области липсата на тестове, управление на риска, документация и надзор може да е нарушение.",
            ],
          ],
        },
      ],
    },
  ],
  closingTitle: "TalentMatch AI трябва да подпомага решенията, не да замества човешката преценка.",
  closing:
    "Стойността му идва от по-бързия подбор, приложен в баланс между ефективност, справедливост, поверителност, прозрачност, отчетност и ефективен човешки надзор.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж целия проект (PDF)",
};

/* ─────────────────────────── Prompt Engineering ─────────────────────────── */

const cases = {
  en: [
    [
      "01",
      "Multimodal image analysis",
      "Multimodal input, length constraint",
      "Brevity has to be asked for explicitly, even with an image.",
    ],
    [
      "02",
      "Structured prompt for personal coaching",
      "Role, context, persona, tone, constraints",
      "Packing every element into one message trades depth for breadth; health topics need safety framing.",
    ],
    [
      "03",
      "Prompt chaining for market research",
      "Chaining, role, dialog prompting",
      "A chain needs a “one question, then wait” rule and the steps actually listed.",
    ],
    [
      "04",
      "High-pressure interview simulation",
      "Role, tone limits, chaining, scoring rubric",
      "Demanding and respectful can live in one prompt; a named rubric beats asking for chain of thought.",
    ],
    [
      "05",
      "Persona-driven dialogue (Google AI Studio)",
      "Character prompting, creative constraints",
      "Temperature and Top P are part of the prompt; format and length must be set.",
    ],
    [
      "06",
      "Tokenisation & prompt efficiency",
      "OpenAI Tokenizer analysis",
      "Tokens, not words, drive cost; decorative structure adds up at scale.",
    ],
    [
      "07",
      "Event planning via prompt chaining",
      "Three linked prompts, context carryover",
      "Missing budget and date make every downstream answer more generic.",
    ],
    [
      "08",
      "Data visualisation & infographic",
      "Iterative refinement, output format",
      "AI-generated figures need a named, verifiable source before sharing.",
    ],
    [
      "09",
      "Ethical marketing email",
      "Role, offer structure, ethical limits",
      "Real, verifiable benefits keep urgency without overpromising.",
    ],
    [
      "10",
      "Market & competitive analysis",
      "Context, generated knowledge",
      "A named framework (segments, SWOT, KPIs) turns a broad chat into a deliverable.",
    ],
    [
      "11",
      "AI website generation (IZTOK 161)",
      "AI site builder, UX critique",
      "Builders nail visual consistency fast; UX completeness still needs review.",
    ],
  ],
  bg: [
    [
      "01",
      "Мултимодален анализ на изображение",
      "Мултимодален вход, ограничение на дължината",
      "Краткостта трябва да се поиска изрично, дори с картинка.",
    ],
    [
      "02",
      "Структуриран промпт за персонален треньор",
      "Роля, контекст, персона, тон, ограничения",
      "Всички елементи в едно съобщение дават ширина за сметка на дълбочина; здравните теми искат рамка за безопасност.",
    ],
    [
      "03",
      "Prompt chaining за пазарно проучване",
      "Верига, роля, диалог",
      "Веригата иска правило „един въпрос, после изчакай“ и реално изброени стъпки.",
    ],
    [
      "04",
      "Симулация на стресово интервю",
      "Роля, граници на тона, верига, рубрика за оценка",
      "Строг и уважителен тон могат да са в един промпт; ясна рубрика е по-добра от искане за chain of thought.",
    ],
    [
      "05",
      "Диалог с персонажи (Google AI Studio)",
      "Character prompting, творчески ограничения",
      "Temperature и Top P са част от промпта; форматът и дължината трябва да са зададени.",
    ],
    [
      "06",
      "Токенизация и ефективност",
      "Анализ с OpenAI Tokenizer",
      "Цената се определя от токените, не от думите; декоративната структура се натрупва при мащаб.",
    ],
    [
      "07",
      "Планиране на събитие с верига от промптове",
      "Три свързани промпта, пренасяне на контекст",
      "Без бюджет и дата всеки следващ отговор е по-общ.",
    ],
    [
      "08",
      "Визуализация и инфографика",
      "Итеративно доуточняване, формат на изхода",
      "AI-генерираните числа искат посочен, проверим източник преди споделяне.",
    ],
    [
      "09",
      "Етичен маркетингов имейл",
      "Роля, структура на офертата, етични граници",
      "Реални, проверими ползи пазят спешността без преувеличени обещания.",
    ],
    [
      "10",
      "Пазарен и конкурентен анализ",
      "Контекст, generated knowledge",
      "Ясна рамка (сегменти, SWOT, KPI) превръща общия разговор в използваем резултат.",
    ],
    [
      "11",
      "Сайт, генериран с AI (IZTOK 161)",
      "AI конструктор на сайтове, UX критика",
      "Конструкторите дават бърза визуална последователност; UX пълнотата пак иска преглед.",
    ],
  ],
};

const promptEn: StudyPage = {
  eyebrow: "Prompt Engineering · Course Portfolio",
  subtitle:
    "Eleven case studies, each with an objective, the actual prompt, the reasoning behind it, an honest critique and an improvement plan: multimodal, chaining, personas, ethics, data and AI-built products.",
  status:
    "SoftUni course project (April 2026). Prompts and evaluations are my own course work; AI-generated figures, such as the UFC infographic, are treated as unverified.",
  meta: [
    ["Role", "Prompt designer & evaluator"],
    ["Tools", "ChatGPT, Gemini, Google AI Studio, OpenAI Tokenizer, an AI website builder"],
    ["Scope", "11 case studies · 35-page portfolio"],
    ["Course", "Prompt Engineering · SoftUni · Apr 2026"],
  ],
  tags: [
    "Prompt chaining",
    "Role prompting",
    "Multimodal",
    "Ethical prompting",
    "Evaluation",
    "Iteration",
  ],
  headline: [
    { value: "11", label: "Case studies, each with prompt, critique and improvement plan" },
    {
      value: "6 steps",
      label: "Problem → prompt → response → evaluation → optimisation → final prompt",
    },
  ],
  sections: [
    {
      label: "01 · Methodology",
      title: "A way of thinking, not a set of finished prompts",
      blocks: [
        {
          t: "p",
          text: "Anyone can paste a clever instruction into a chatbot. The harder skill is deciding why a prompt should be structured a certain way, predicting where it will fall short and knowing how to improve it next time. Nothing here is presented as a perfect answer: the value is in the iteration.",
        },
        {
          t: "flow",
          items: [
            { title: "Business problem" },
            { title: "Prompt design" },
            { title: "AI response" },
            { title: "Evaluation" },
            { title: "Optimisation" },
            { title: "Final prompt" },
          ],
        },
      ],
    },
    {
      label: "02 · The 11 Case Studies",
      title: "From a one-line image prompt to an AI-built website",
      blocks: [
        {
          t: "table",
          head: ["#", "Case study", "Techniques", "Key takeaway"],
          rows: cases.en,
        },
      ],
    },
    {
      label: "03 · Deep Dive · Interview Simulation",
      title: "Tough, but never insulting",
      blocks: [
        {
          t: "quote",
          text: "You play a Coca-Cola director interviewing me for the role. Be strict, direct and provocative, with no personal insults. Ask one question at a time and wait for my answer. After each answer, score me 1–10 with criteria, strengths, weaknesses and one improvement.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "What the first draft got wrong",
              items: [
                "Asked the model to be “rude”, which can slide into disrespect",
                "Asked it to reveal its chain of thought, which is rarely reliable",
              ],
            },
            {
              title: "How I fixed it",
              items: [
                "“Strict, direct and provocative, without insults”",
                "A named rubric instead of chain of thought",
                "Next: a fixed 6 questions on set themes and a final overall score",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "04 · Deep Dive · Ethical Marketing Email",
      title: "Urgency without promises the product can't keep",
      blocks: [
        {
          t: "p",
          text: "A promo email for a beard foam (€17.99, 200 ml, 30-day offer, free derma roller) aimed at men over 18 who struggle to grow a full beard.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "First draft",
              items: [
                "Leaned on unprovable claims: guaranteed respect from others, automatic “authority”",
                "Engaging, but ethically weak and risky under most ad-platform policies",
              ],
            },
            {
              title: "Final prompt",
              items: [
                "Focus on confidence and personal style, no guaranteed result",
                "Real product benefits only: supports conditions for hair growth, cares for the skin",
                "Next: subject line, preview text, CTA and two A/B versions",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "05 · Deep Dive · Tokenisation",
      title: "Measuring what a prompt really costs",
      blocks: [
        {
          t: "stats",
          items: [
            { value: "1,622", label: "Characters with spaces" },
            { value: "1,405", label: "Characters without spaces" },
            { value: "218", label: "Words" },
          ],
        },
        {
          t: "p",
          text: "The exact token count wasn't clear enough in the screenshot to confirm, so it isn't reported. Trimming repeated bullet framing, merging short sentences and dropping the closing “I can also help with…” offer would make the text more compact.",
        },
      ],
    },
    {
      label: "06 · What I Learned",
      title: "Context, constraints, iteration, evaluation",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Clear context beats a long prompt",
              body: "A short prompt with a defined role, audience and goal consistently outperformed a longer, vaguer one.",
            },
            {
              title: "Constraints improve quality",
              body: "Sentence limits, tone rules and explicit “don't” instructions produced sharper, more usable output.",
            },
            {
              title: "Good prompts are built through iteration",
              body: "None of the strongest results came from a first draft; chaining and rewriting after a weak result did.",
            },
            {
              title: "Evaluation matters as much as the prompt",
              body: "Deciding honestly what worked turned chat transcripts into a body of work, and made the interview and email prompts responsible.",
            },
          ],
        },
        {
          t: "list",
          items: [
            "Context over complexity",
            "Structure over randomness",
            "Iteration over perfection",
            "Evaluation over assumptions",
            "Ethics as part of the prompt, not an afterthought",
            "AI as a collaborator, not a replacement",
          ],
        },
      ],
    },
  ],
  closingTitle: "Need prompts and AI workflows your team can rely on?",
  closing:
    "I design prompts with clear context and constraints, test them and improve them until the output is usable.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Portfolio (PDF)",
};

const promptBg: StudyPage = {
  eyebrow: "Prompt Engineering · Курсово портфолио",
  subtitle:
    "Единадесет кейса, всеки с цел, реалния промпт, логиката зад него, честна критика и план за подобрение: мултимодални промптове, вериги, персони, етика, данни и продукти, създадени с AI.",
  status:
    "Курсов проект в SoftUni (април 2026). Промптовете и оценките са моя курсова работа; AI-генерираните данни, като UFC инфографиката, се третират като непроверени.",
  meta: [
    ["Роля", "Дизайн и оценка на промптове"],
    [
      "Инструменти",
      "ChatGPT, Gemini, Google AI Studio, OpenAI Tokenizer, AI конструктор на сайтове",
    ],
    ["Обхват", "11 кейса · портфолио от 35 страници"],
    ["Курс", "Prompt Engineering · SoftUni · април 2026"],
  ],
  tags: [
    "Prompt chaining",
    "Role prompting",
    "Мултимодални",
    "Етични промптове",
    "Оценка",
    "Итерация",
  ],
  headline: [
    { value: "11", label: "Кейса, всеки с промпт, критика и план за подобрение" },
    {
      value: "6 стъпки",
      label: "Проблем → промпт → отговор → оценка → оптимизация → финален промпт",
    },
  ],
  sections: [
    {
      label: "01 · Методология",
      title: "Начин на мислене, а не сбирка готови промптове",
      blocks: [
        {
          t: "p",
          text: "Всеки може да постави умна инструкция в чатбот. По-трудното е да решиш защо промптът трябва да е структуриран точно така, да предвидиш къде ще се провали и да знаеш как да го подобриш следващия път. Нищо тук не е представено като перфектен отговор: стойността е в итерацията.",
        },
        {
          t: "flow",
          items: [
            { title: "Бизнес проблем" },
            { title: "Дизайн на промпта" },
            { title: "Отговор на AI" },
            { title: "Оценка" },
            { title: "Оптимизация" },
            { title: "Финален промпт" },
          ],
        },
      ],
    },
    {
      label: "02 · 11-те кейса",
      title: "От промпт на един ред за снимка до сайт, генериран с AI",
      blocks: [
        {
          t: "table",
          head: ["#", "Кейс", "Техники", "Основен извод"],
          rows: cases.bg,
        },
      ],
    },
    {
      label: "03 · В дълбочина · Симулация на интервю",
      title: "Строго, но никога обидно",
      blocks: [
        {
          t: "quote",
          text: "Ти играеш ролята на директор на Coca-Cola и ме интервюираш за позицията. Бъди строг, директен и провокативен, без лични обиди. Задавай въпросите един по един и изчаквай отговора ми. След всеки отговор ми дай оценка от 1 до 10 с критерии, силни страни, слабости и препоръка.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Какво беше грешно в първата версия",
              items: [
                "Искаше моделът да е „нелюбезен“, което лесно става неуважително",
                "Искаше разкриване на chain of thought, което рядко е надеждно",
              ],
            },
            {
              title: "Как го поправих",
              items: [
                "„Строг, директен и провокативен, без обиди“",
                "Ясна рубрика вместо chain of thought",
                "Следващо: точно 6 въпроса по зададени теми и обща оценка накрая",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "04 · В дълбочина · Етичен маркетингов имейл",
      title: "Спешност без обещания, които продуктът не може да изпълни",
      blocks: [
        {
          t: "p",
          text: "Промо имейл за пяна за брада (€17,99, 200 мл, оферта за 30 дни, безплатен дерма ролер) към мъже над 18 г., на които брадата расте трудно.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Първа версия",
              items: [
                "Разчиташе на недоказуеми обещания: гарантирано уважение от околните, автоматичен „авторитет“",
                "Ангажиращо, но етично слабо и рисково спрямо правилата на рекламните платформи",
              ],
            },
            {
              title: "Финален промпт",
              items: [
                "Фокус върху увереност и личен стил, без гарантиран резултат",
                "Само реални ползи: подпомага условията за растеж на косъма и се грижи за кожата",
                "Следващо: subject line, preview text, CTA и две версии за A/B тест",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "05 · В дълбочина · Токенизация",
      title: "Колко реално струва един текст",
      blocks: [
        {
          t: "stats",
          items: [
            { value: "1 622", label: "Символа с интервали" },
            { value: "1 405", label: "Символа без интервали" },
            { value: "218", label: "Думи" },
          ],
        },
        {
          t: "p",
          text: "Точният брой токени не се виждаше достатъчно ясно в скрийншота, затова не е посочен. Текстът става по-компактен без повтарящата се bullet рамка, с обединени кратки изречения и без финалното „Мога да ти помогна още с…“.",
        },
      ],
    },
    {
      label: "06 · Какво научих",
      title: "Контекст, ограничения, итерация, оценка",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Ясният контекст бие дългия промпт",
              body: "Кратък промпт с ясна роля, аудитория и цел постоянно се справяше по-добре от дълъг и неясен.",
            },
            {
              title: "Ограниченията подобряват качеството",
              body: "Лимит на изреченията, правила за тона и изрични „не прави“ дадоха по-точни и използваеми резултати.",
            },
            {
              title: "Добрият промпт се гради с итерации",
              body: "Нито един от най-силните резултати не дойде от първа версия; дойдоха от веригите и пренаписването след слаб отговор.",
            },
            {
              title: "Оценката е толкова важна, колкото промпта",
              body: "Честната преценка какво работи превърна разговорите в истинска работа и направи промптовете за интервюто и имейла отговорни.",
            },
          ],
        },
        {
          t: "list",
          items: [
            "Контекст пред сложност",
            "Структура пред случайност",
            "Итерация пред перфекционизъм",
            "Оценка пред предположения",
            "Етиката е част от промпта, а не допълнение",
            "AI като сътрудник, а не заместител",
          ],
        },
      ],
    },
  ],
  closingTitle: "Търсите промптове и AI процеси, на които екипът да може да разчита?",
  closing:
    "Пиша промптове с ясен контекст и ограничения, тествам ги и ги подобрявам, докато резултатът стане използваем.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж цялото портфолио (PDF)",
};

export const aiAutomationStudy = { en: automationEn, bg: automationBg };
export const aiPrivacyStudy = { en: privacyEn, bg: privacyBg };
export const promptEngineeringStudy = { en: promptEn, bg: promptBg };
