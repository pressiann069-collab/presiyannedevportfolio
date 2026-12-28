import { describe, expect, test } from "vitest";
import { portfolioProjects, filterPortfolio, portfolioCategories } from "./portfolio";
import { programs } from "./education";
import { en } from "./en";
import { bg } from "./bg";

describe("Portfolio integrity", () => {
  test("professional qualification is in progress", () => {
    expect(programs.find((p) => p.id === "digital-marketing")?.status).toBe("in-progress");
  });
  test("named programs keep their recorded status", () => {
    expect(programs.map((p) => [p.id, p.status])).toEqual([
      ["marketing-ba", "in-progress"],
      ["digital-marketing", "in-progress"],
      ["ai-content", "in-progress"],
      ["ai-fundamentals", "completed"],
    ]);
  });
  test("copywriting proposals remain speculative", () => {
    expect(filterPortfolio("Copywriting").map((p) => [p.slug, p.speculative])).toEqual([
      ["cska-armwrestling-90-videos", true],
      ["thepact-short-form-scripts", true],
      ["sofia-film-fest", true],
      ["kamenitza", true],
    ]);
  });
  test("Excel salary exclusions preserve the supplied concrete counts", () => {
    expect(portfolioProjects.find((p) => p.slug === "excel-data-analysis-part-2")?.dataset).toEqual(
      { rows: 32672, salaryEntries: 22036, missingSalaries: 10636, cohort: 4126 },
    );
  });
  test("all five requested filters are available", () => {
    expect(portfolioCategories).toEqual([
      "Digital Marketing",
      "Data Analytics",
      "Copywriting",
      "AI/Automation",
      "Video Editing",
      "Strategic Marketing",
      "Business Mastery",
      "Profit Systems",
    ]);
    expect(filterPortfolio("Data Analytics").map((p) => p.slug)).toEqual([
      "sol-bor-ai-data-analysis",
      "excel-data-analysis-part-1",
      "excel-data-analysis-part-2",
      "dbt-data-analysis-part-5",
      "dbt-data-analysis-part-4",
      "dbt-data-analysis-part-3",
      "dbt-data-analysis-part-2",
      "dbt-data-analysis-part-1",
      "power-bi-data-analysis-part-6",
      "power-bi-data-analysis-part-5",
      "power-bi-data-analysis-part-4",
      "power-bi-data-analysis-part-3",
      "power-bi-data-analysis-part-2",
      "power-bi-data-analysis-part-1",
      "excel-data-analysis-part-9",
      "excel-data-analysis-part-8",
      "excel-data-analysis-part-7",
      "excel-data-analysis-part-6",
      "excel-data-analysis-part-5",
      "excel-data-analysis-part-4",
      "excel-data-analysis-part-3",
    ]);
  });
  test("current German proficiency is A2 in both languages", () => {
    expect(en.cv.languages.find((l) => l.name === "German")?.level.split(" · ")[0]).toBe("A2");
    expect(bg.cv.languages.find((l) => l.name === "Немски")?.level.split(" · ")[0]).toBe("A2");
  });
  test("case study URLs are preserved, newest first", () => {
    const slugs = [
      "content-management-pn-digital",
      "tiktok-marketing-pn-digital",
      "meta-facebook-marketing-strategy",
      "google-ads-praktiker",
      "email-marketing-brevo",
      "seo-glamira",
      "content-marketing",
      "ga4-marketing-analytics",
    ];
    expect(en.studies.map((s) => s.slug)).toEqual(slugs);
    expect(bg.studies.map((s) => s.slug)).toEqual(slugs);
  });
});
