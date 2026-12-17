#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-task-manager",
  "title": "AI Task Manager - Break down projects into prioritized tasks, dependencies, sprints, and GTD checklists | Phân rã dự án thành đầu việc ưu tiên, lộ trình sprint và danh sách theo dõi",
  "description": "Break down projects into prioritized tasks, dependencies, sprints, and GTD checklists. Phân rã dự án thành đầu việc ưu tiên, lộ trình sprint và danh sách theo dõi. Target: Project Leads, Teams / Quản lý dự án, Nhóm làm việc.",
  "prompts": [
    "Project kickoff & scoping (Khởi động & phân rã dự án):",
    "Break a high-level initiative, PRD, or feature request into epics, milestones, and atomic tasks",
    "Backlog prioritization (Sắp xếp ưu tiên backlog):"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
