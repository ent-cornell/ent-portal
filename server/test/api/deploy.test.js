// The deployment settings in vercel.json: the daily backup cron.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { matchRoute } from "../../lib/http/router.js";
import { PARAM_TESTS, ROUTES } from "../../lib/routes.js";

const vercel = JSON.parse(readFileSync(new URL("../../../vercel.json", import.meta.url), "utf8"));
const API_PREFIX = "/api/portal/";

describe("crons", () => {
  it("calls the backup once a day", () => {
    expect(vercel.crons).toHaveLength(1);
    const [cron] = vercel.crons;
    expect(cron.path.startsWith(API_PREFIX)).toBe(true);
    const route = cron.path.slice(API_PREFIX.length);
    expect(matchRoute(ROUTES, route, "GET", PARAM_TESTS).entry.path).toBe("cron/backup");
    // Hobby plans allow one run a day: a fixed minute and hour, every day.
    expect(cron.schedule).toMatch(/^\d{1,2} \d{1,2} \* \* \*$/);
  });
});
