# AI Task Manager

> **EN:** Break down projects into prioritized tasks, dependencies, sprints, and GTD checklists | **VI:** Phân rã dự án thành đầu việc ưu tiên, lộ trình sprint và danh sách theo dõi
> **Target Users / Đối tượng:** Project Leads, Teams / Quản lý dự án, Nhóm làm việc | **Group:** Global Bilingual | **Categories:** `Business, Automation`

Break down projects into prioritized tasks, dependencies, sprints, and GTD checklists. Phân rã dự án thành đầu việc ưu tiên, lộ trình sprint và danh sách theo dõi.

---

## When to Use / Khi nào sử dụng

- **Project kickoff & scoping (Khởi động & phân rã dự án):**
- Break a high-level initiative, PRD, or feature request into epics, milestones, and atomic tasks.
- **Backlog prioritization (Sắp xếp ưu tiên backlog):**
- Rank competing tasks using MoSCoW or RICE frameworks when time, budget, or engineering capacity is constrained.
- **Dependency & bottleneck mapping (Xác định phụ thuộc & điểm nghẽn):**

## Workflow / Quy trình thực hiện

1. **Decompose via WBS (Phân rã theo WBS):**
2. **Prioritize & Score (Đánh giá & Xếp hạng ưu tiên):**
3. **Map Dependencies (Lập bản đồ phụ thuộc):**
4. **Define Done & Capacity Fit (Thiết lập Definition of Done & Phân bổ Sprint):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-task-manager/SKILL.md](./skills/ai-task-manager/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-task-manager/references/templates.md](./skills/ai-task-manager/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-task-manager.git
```

### Antigravity (Plugin)
Copy `ai-task-manager/` into your plugins directory / Chép thư mục `ai-task-manager/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-task-manager\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-task-manager/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-task-manager/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-task-manager/SKILL.md` and bilingual templates in `skills/ai-task-manager/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Project kickoff & scoping (Khởi động & phân rã dự án):"*
- *"Break a high-level initiative, PRD, or feature request into epics, milestones, and atomic tasks"*
- *"Backlog prioritization (Sắp xếp ưu tiên backlog):"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
