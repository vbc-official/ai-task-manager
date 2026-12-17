---
name: ai-task-manager
description: Break down projects into prioritized tasks, dependencies, sprints, and GTD checklists. Phân rã dự án thành đầu việc ưu tiên, lộ trình sprint và danh sách theo dõi.
metadata:
  title: "AI Task Manager"
  group: "Global Bilingual"
  target_users: "Project Leads, Teams / Quản lý dự án, Nhóm làm việc"
  menu_categories:
    - "Business"
    - "Automation"
  version: "1.0.0"
---

# AI Task Manager

Transform ambiguous goals, PRDs, or meeting notes into structured Work Breakdown Structures (WBS), prioritized backlogs, dependency maps, sprint plans, and actionable GTD checklists.
Chuyển hóa mục tiêu mơ hồ, tài liệu yêu cầu hoặc biên bản họp thành cấu trúc phân rã công việc (WBS), danh sách ưu tiên, bản đồ phụ thuộc, kế hoạch sprint và checklist GTD thực thi ngay.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Project kickoff & scoping (Khởi động & phân rã dự án):**
  - Break a high-level initiative, PRD, or feature request into epics, milestones, and atomic tasks.
- **Backlog prioritization (Sắp xếp ưu tiên backlog):**
  - Rank competing tasks using MoSCoW or RICE frameworks when time, budget, or engineering capacity is constrained.
- **Dependency & bottleneck mapping (Xác định phụ thuộc & điểm nghẽn):**
  - Identify `Blocked-by` / `Blocks` relationships and the critical path before sprint commitment.
- **Sprint planning (Lập kế hoạch sprint):**
  - Allocate tasks into time-boxed iterations based on team capacity and clear Definition of Done (DoD).
- **Personal or team GTD execution (Danh sách theo dõi hàng ngày/tuần):**
  - Convert scattered to-dos into Next Actions, Waiting For, and Scheduled checklists.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer these inputs with sensible defaults if missing:

1. **Goal or Source Material (Mục tiêu hoặc Tài liệu đầu vào):**
   - Project brief, feature list, meeting transcript, or raw brain dump.
   - Tài liệu mô tả dự án, danh sách tính năng hoặc ghi chú rời rạc.
2. **Timeline & Cadence (Thời hạn & Nhịp độ):**
   - Default to 2-week sprints for product teams or a 1-week GTD execution horizon for personal/ops tasks.
   - Mặc định chu kỳ sprint 2 tuần cho nhóm sản phẩm hoặc 1 tuần cho đầu việc vận hành.
3. **Team Capacity & Roles (Nhân sự & Năng lực):**
   - Number of contributors, roles, or story-point/hour budget. Default to role-agnostic estimates (`S / M / L` or hours) if team size is unknown.
   - Số lượng thành viên, vai trò hoặc quỹ giờ công; dùng ước lượng tương đối nếu chưa rõ nhân sự.
4. **Prioritization Framework (Phương pháp ưu tiên):**
   - Default to **MoSCoW** (`Must`, `Should`, `Could`, `Won't`) for scope/release planning.
   - Use **RICE** (`Reach`, `Impact`, `Confidence`, `Effort`) when quantitative scoring is needed across competing ideas.
5. **Constraints & Risks (Ràng buộc & Rủi ro):**
   - Hard deadlines, external vendor approvals, legal reviews, or technical prerequisites.
   - Các mốc thời gian cứng, phê duyệt từ đối tác bên ngoài hoặc điều kiện tiên quyết kỹ thuật.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Decompose via WBS (Phân rã theo WBS):**
   - Group work into logical Workstreams/Epics, then break each into atomic tasks (ideally 2-8 hours of effort, single owner).
   - Start every task title with a clear action verb (e.g., "Build", "Verify", "Deploy" / "Xây dựng", "Kiểm thử", "Triển khai").
   - Avoid vague buckets like "Work on backend" or "Handle marketing".
2. **Prioritize & Score (Đánh giá & Xếp hạng ưu tiên):**
   - Tag every task with MoSCoW priority (`Must` / `Should` / `Could` / `Won't`) or compute RICE score when comparing trade-offs.
   - Separate critical-path deliverables from nice-to-have polish so scope cuts are painless.
3. **Map Dependencies (Lập bản đồ phụ thuộc):**
   - Explicitly record `Blocked-by` and `Enables` links between tasks.
   - Flag external blockers (vendor API, legal sign-off, design assets) so they are initiated early.
   - Ensure critical-path tasks are scheduled in the earliest feasible sprint.
4. **Define Done & Capacity Fit (Thiết lập Definition of Done & Phân bổ Sprint):**
   - Attach a concise, testable **Definition of Done (DoD)** to key deliverables.
   - Sequence tasks into sprints or daily/weekly GTD buckets without exceeding stated capacity (reserve 15-20% buffer for QA and unknowns).
   - Keep GTD Next Actions concrete enough to execute in one sitting without further planning.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the plan using this clear, scannable layout:

1. **Project Snapshot (Tổng quan kế hoạch):**
   - Objective, planning horizon, prioritization method, and total estimated effort.
   - Mục tiêu cốt lõi, khung thời gian, phương pháp ưu tiên và tổng nỗ lực ước tính.
2. **Prioritized Task & WBS Table (Bảng phân rã & Ưu tiên công việc):**
   - Columns: `ID` | `Workstream` | `Task` | `Priority` | `Effort` | `Blocked-by` | `Owner` | `DoD`.
   - Chia nhỏ công việc theo nhóm, gắn mức độ ưu tiên, người phụ trách và tiêu chí hoàn thành.
3. **Sprint / Milestone Roadmap (Lộ trình Sprint / Cột mốc):**
   - Grouped sequence showing what ships in Sprint 1, Sprint 2, etc., respecting dependencies and capacity buffer.
   - Sắp xếp thứ tự bàn giao theo từng tuần hoặc sprint, đảm bảo không vượt quá năng lực nhóm.
4. **GTD Action Checklist (Danh sách theo dõi GTD):**
   - Ready-to-check `[ ]` items split into **Next Actions (Làm ngay)**, **Waiting For (Đang chờ)**, and **Scheduled (Lịch hẹn)**.
   - Phân tách rõ việc làm ngay, việc đang chờ phản hồi và các mốc họp hoặc kiểm tra cố định.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every plan against these criteria before finalizing:

- [ ] **Atomic & Actionable:** Every task starts with an action verb and is small enough to track clearly.
- [ ] **No Circular Dependencies:** `Blocked-by` chains form a valid directed acyclic sequence matching the sprint order.
- [ ] **Capacity Realism:** Sprint or weekly allocations respect capacity limits and include 15-20% buffer for review/QA.
- [ ] **Testable DoD:** Every `Must` item has an observable completion criterion (not vague "done").
- [ ] **GTD Clarity:** Immediate next physical/digital actions are separated from blocked or waiting items.
- [ ] **Bilingual Consistency:** Task titles, owners, and DoD statements match the user's requested language cleanly.
- [ ] **Scope Protection:** `Could` and `Won't` items are explicitly deferred so critical-path tasks stay focused.
- [ ] **Template Alignment:** Formatting and field structure match [references/templates.md](./references/templates.md).
