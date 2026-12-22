import type { StudyPage } from "./solBor";

// Source: "SEO Audits 001 — Dental Clinic" (PDF). Simulated case adapted from Real World App's
// Daily Puzzle; the audit plan and the illustrative calculations are Presiyan's.

const audit001En: StudyPage = {
  eyebrow: "SEO Audit 001 · Local Search · Simulated Case",
  subtitle:
    "Organic traffic to a dental clinic rose 60% in three months, yet bookings and revenue from search barely moved. What to check first, how to trace search to appointment, and whether SEO pays for itself.",
  status:
    "Simulated case adapted from Real World App's Daily Puzzle. The audit plan and the illustrative calculations are mine; actual visit counts were not provided, so traffic is shown as an index and the money figures only illustrate the method.",
  meta: [
    ["Situation", "Dental clinic · organic traffic +60%, bookings flat"],
    ["Focus", "Search intent and the search-to-revenue funnel"],
    ["Tools", "Google Search Console, GA4, CRM & POS records"],
    ["Series", "SEO Audits"],
  ],
  tags: ["SEO", "Local search", "Search intent", "GSC", "GA4", "ROI"],
  headline: [{ value: "+60%", label: "Organic traffic in the case, 3 months (index 100 → 160)" }],
  sections: [
    {
      label: "01 · The situation",
      title: "More traffic, flat revenue",
      blocks: [
        {
          t: "p",
          text: "Over three months, a dental clinic saw organic traffic rise by 60%, yet bookings and revenue from search barely moved. Enquiries about high-value treatments like implants stayed flat. What do you check first?",
        },
        {
          t: "callout",
          label: "First check · Search intent",
          text: "Were the new visitors looking to book? Find the pages that gained clicks, then check whether those pages brought the practice more local enquiries and confirmed bookings.",
        },
      ],
    },
    {
      label: "02 · The audit plan",
      title: "From search to appointment",
      blocks: [
        {
          t: "p",
          text: "Start with two comparable periods. Use the same definition of an organic visit and allow equal time for patients to book and pay.",
        },
        {
          t: "flow",
          items: [
            {
              title: "GSC · Find the pages that gained clicks",
              body: "Sort pages by the change in clicks, review the queries behind the largest gains, and separate general questions from searches for local treatment.",
            },
            {
              title: "GA4 · Check what visitors did next",
              body: "Filter to organic sessions; per landing page compare visits, booking starts and completed bookings. Test the form on mobile and make sure each booking counts once.",
            },
            {
              title: "CRM & POS · Reconcile bookings with payments",
              body: "Match online bookings and tracked calls to appointments, count each patient once, check attendance and collected revenue, and flag bookings with an unknown source.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Scenario A · Informational (“why do my gums bleed”)",
              items: [
                "Where the article discusses gum care, add a “Book a gum assessment” link to the periodontal care booking page.",
                "Track completed bookings.",
              ],
            },
            {
              title: "Scenario B · Transactional (“dentist near me”)",
              items: [
                "Check available slots and test a mobile form with at most three fields.",
                "Track confirmed bookings per 100 organic sessions.",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "03 · Does SEO pay for itself?",
      title: "The unit economics, step by step",
      blocks: [
        {
          t: "keyValue",
          title: "Illustrative month · assumes all 12 bookings are new patients who attend and pay",
          rows: [
            { k: "Bookings", v: "300 organic visits × 4% booking rate = 12 bookings" },
            { k: "Revenue", v: "12 patients × £250 per treatment = £3,000 a month" },
            { k: "Revenue per £ spent", v: "£3,000 ÷ £1,000 monthly SEO fee = 3×" },
            {
              k: "ROI after treatment costs",
              v: "(£3,000 − £1,200 − £1,000) ÷ £1,000 = 80%, if all £3,000 is additional revenue",
            },
            {
              k: "Paid search benchmark",
              v: "£4,000 attributed revenue ÷ £1,000 in Google Ads = 4× ROAS",
            },
          ],
        },
        {
          t: "p",
          text: "Estimate first how much revenue the clinic would have earned without SEO. While organic rankings improve, test local ads for “dentist near me” and “emergency dentist” when the clinic has open slots, and track paid bookings separately so the same patient is not counted twice.",
        },
      ],
    },
  ],
  closingTitle: "Traffic up, bookings flat?",
  closing:
    "I audit the whole path from search query to paid appointment, so SEO is judged on bookings and revenue, not on visits.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Audit PDF",
};

const audit001Bg: StudyPage = {
  eyebrow: "SEO одит 001 · Локално търсене · Симулиран казус",
  subtitle:
    "Органичният трафик на стоматологична клиника расте с 60% за три месеца, но записванията и приходите от търсене почти не се променят. Какво да се провери първо, как да се проследи пътят от търсенето до часа при зъболекаря и дали SEO се изплаща.",
  status:
    "Симулиран казус, адаптиран от Daily Puzzle на Real World App. Планът за одит и примерните изчисления са мои; реалният брой посещения не е даден, затова трафикът е показан като индекс, а сумите само илюстрират метода.",
  meta: [
    ["Ситуация", "Стоматологична клиника · органичен трафик +60%, записванията без промяна"],
    ["Фокус", "Намерение при търсене и пътят от търсене до приход"],
    ["Инструменти", "Google Search Console, GA4, данни от CRM и касата"],
    ["Поредица", "SEO одити"],
  ],
  tags: ["SEO", "Локално търсене", "Намерение при търсене", "GSC", "GA4", "ROI"],
  headline: [
    { value: "+60%", label: "Органичен трафик по условие на казуса, 3 месеца (индекс 100 → 160)" },
  ],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Повече трафик, същите приходи",
      blocks: [
        {
          t: "p",
          text: "За три месеца органичният трафик на стоматологична клиника се увеличава с 60%, но записванията и приходите от търсене почти не помръдват. Запитванията за скъпи процедури като импланти остават същите. Какво проверяваш първо?",
        },
        {
          t: "callout",
          label: "Първа проверка · Намерение при търсене",
          text: "Дали новите посетители са търсили да се запишат? Намираш страниците, които са получили повече кликове, и проверяваш дали те са донесли повече местни запитвания и потвърдени часове.",
        },
      ],
    },
    {
      label: "02 · Планът за одит",
      title: "От търсенето до часа при зъболекаря",
      blocks: [
        {
          t: "p",
          text: "Започваш с два сравними периода. Използваш едно и също определение за органично посещение и оставяш еднакво време пациентите да се запишат и да платят.",
        },
        {
          t: "flow",
          items: [
            {
              title: "GSC · Страниците с повече кликове",
              body: "Подреждаш страниците по промяната в кликовете, преглеждаш заявките зад най-големите ръстове и отделяш общите въпроси от търсенията за местно лечение.",
            },
            {
              title: "GA4 · Какво правят посетителите след това",
              body: "Филтрираш органичните сесии и за всяка входна страница сравняваш посещения, започнати и завършени записвания. Тестваш формата на телефон и проверяваш, че всяко записване се брои веднъж.",
            },
            {
              title: "CRM и каса · Записванията срещу плащанията",
              body: "Свързваш онлайн записванията и проследените обаждания с реалните часове, броиш всеки пациент веднъж, проверяваш дали е дошъл и колко е платил и отбелязваш записвания с неизвестен източник.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Сценарий A · Информационно търсене („защо ми кървят венците“)",
              items: [
                "Там, където статията говори за грижа за венците, добавяш линк „Запиши преглед на венците“ към страницата за записване за пародонтология.",
                "Следиш завършените записвания.",
              ],
            },
            {
              title: "Сценарий B · Търсене с цел записване („зъболекар наблизо“)",
              items: [
                "Проверяваш свободните часове и тестваш форма за телефон с най-много три полета.",
                "Следиш потвърдените записвания на 100 органични сесии.",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "03 · Изплаща ли се SEO?",
      title: "Икономиката, стъпка по стъпка",
      blocks: [
        {
          t: "keyValue",
          title:
            "Примерен месец · приема се, че и 12-те записвания са нови пациенти, които идват и плащат",
          rows: [
            { k: "Записвания", v: "300 органични посещения × 4% записвания = 12 записвания" },
            { k: "Приходи", v: "12 пациенти × £250 на лечение = £3 000 на месец" },
            { k: "Приход на £ разход", v: "£3 000 ÷ £1 000 месечна такса за SEO = 3×" },
            {
              k: "ROI след разходите за лечение",
              v: "(£3 000 − £1 200 − £1 000) ÷ £1 000 = 80%, ако всичките £3 000 са допълнителен приход",
            },
            {
              k: "Сравнение с платено търсене",
              v: "£4 000 приписан приход ÷ £1 000 в Google Ads = 4× ROAS",
            },
          ],
        },
        {
          t: "p",
          text: "Първо прецени колко приход клиниката би имала и без SEO. Докато органичните позиции се подобряват, тествай местни реклами за „зъболекар наблизо“ и „спешен зъболекар“, когато има свободни часове, и следи платените записвания отделно, за да не броиш един пациент два пъти.",
        },
      ],
    },
  ],
  closingTitle: "Трафикът расте, а записванията не?",
  closing:
    "Одитирам целия път от заявката в търсачката до платения час, така че SEO се оценява по записвания и приходи, а не по посещения.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж одита (PDF)",
};

export const seoAudit001 = { en: audit001En, bg: audit001Bg };
