import { expect, test } from "bun:test";
import { pick, type Entry } from "../Exploited vulnerability brief/Find new entries/pick";
import settings from "../Exploited vulnerability brief/Find new entries/settings.json";
import { message } from "../Exploited vulnerability brief/Write the message/message";

const entry = (cveID: string, vendorProject: string, product: string, dateAdded: string, ransomware = "Unknown"): Entry => ({
  cveID, vendorProject, product, dateAdded, vulnerabilityName: `${product} flaw`, dueDate: "2027-01-02", knownRansomwareCampaignUse: ransomware,
});
const all = [
  entry("CVE-2026-4", "PaperCut", "PaperCut NG/MF", "2026-12-30", "Known"),
  entry("CVE-2026-3", "Broadcom", "VMware vCenter", "2026-12-29"),
  entry("CVE-2026-2", "Trellix", "HX Console", "2026-12-30"),
  entry("CVE-2025-1", "Cisco", "IOS XE", "2026-12-01"),
];
const options = { ...settings, today: new Date("2026-12-31T07:00:00Z"), seen: () => false };
const names = (entries: Entry[]) => entries.map((found) => found.cveID);

test("only new entries of your products, the oldest first", () => {
  expect(names(pick(all, options).entries)).toEqual(["CVE-2026-3", "CVE-2026-4"]);
});

test("an entry that was in a message does not come again", () => {
  expect(names(pick(all, { ...options, seen: (cve) => cve === "CVE-2026-3" }).entries)).toEqual(["CVE-2026-4"]);
});

test("what does not fit in one run is named, not dropped", () => {
  const found = pick(all, { ...options, perRun: 1 });
  expect(names(found.entries)).toEqual(["CVE-2026-3"]);
  expect(found.later).toEqual(["CVE-2026-4"]);
});

test("one entry by hand, whatever its age or product", () => {
  expect(names(pick(all, { ...options, wanted: " cve-2025-1 " }).entries)).toEqual(["CVE-2025-1"]);
  expect(pick(all, { ...options, wanted: "CVE-1999-1" }).entries).toEqual([]);
});

test("the message names each vendor once, the due date and what comes next", () => {
  const text = message({ entries: [all[1]!, all[0]!], later: ["CVE-2026-9"], brief: "Fix: 26.0.8", link: "https://automatio.ai/chat/x" });
  expect(text).toContain("CISA lists 2 vulnerabilities that are used in attacks right now:");
  expect(text).toContain("- CVE-2026-3 Broadcom VMware vCenter: due 2027-01-02\n");
  expect(text).toContain("- CVE-2026-4 PaperCut NG/MF: due 2027-01-02, used by ransomware groups\n");
  expect(text).toContain("In the next message: CVE-2026-9");
});
