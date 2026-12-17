# Task & Sprint Planning Templates

## 1. English Example: Feature Launch WBS & Sprint Plan

### Project Snapshot
- **Objective:** Launch Self-Serve Billing Portal v1
- **Horizon:** 2-Week Sprint (Capacity: 40 dev hours)
- **Method:** MoSCoW + Dependency Mapping

### Prioritized WBS Table
| ID | Workstream | Task | Priority | Effort | Blocked-by | Owner | DoD |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | Backend | Configure Stripe webhook handler | Must | 6h | None | Backend Dev | Verified with test events & signature check |
| T2 | Backend | Build invoice PDF endpoint | Must | 8h | T1 | Backend Dev | Returns valid PDF under 500ms |
| T3 | Frontend | Implement billing history table | Must | 6h | T2 | Frontend Dev | Renders paginated invoices & download link |
| T4 | QA | Run end-to-end payment regression | Must | 4h | T3 | QA Lead | All 8 test cases pass in staging |
| T5 | Docs | Publish help-center billing FAQ | Should | 3h | T3 | Ops | Live URL reviewed by Support |

### Sprint Roadmap
- **Week 1 (Core API & UI):** Complete `T1` -> `T2`, start `T3`.
- **Week 2 (Integration & Release):** Finish `T3` -> `T4` and `T5`, keep 13h buffer for bug fixes.

### GTD Action Checklist
- **Next Actions:**
  - [ ] Start `T1`: Set up Stripe webhook secret in staging env.
- **Waiting For:**
  - [ ] Finance sign-off on invoice tax footer text.
- **Scheduled:**
  - [ ] Staging regression review on Thursday 14:00.

---

## 2. Vietnamese Example: Kế hoạch triển khai Chiến dịch Ra mắt Sản phẩm

### Tổng quan kế hoạch
- **Mục tiêu:** Ra mắt trang đích (Landing Page) bộ sưu tập mới
- **Thời gian:** Sprint 1 tuần (Năng lực: 30 giờ làm việc)
- **Phương pháp:** MoSCoW & Danh sách GTD

### Bảng phân rã & Ưu tiên công việc
| ID | Nhóm việc | Đầu việc | Ưu tiên | Nỗ lực | Phụ thuộc | Phụ trách | Tiêu chí hoàn thành (DoD) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| V1 | Nội dung | Viết kịch bản & thông điệp chính | Must | 4h | Không | Content | Được Quản lý duyệt bản cuối |
| V2 | Thiết kế | Thiết kế giao diện desktop & mobile | Must | 8h | V1 | Designer | Xuất đủ file Figma & ảnh nén WebP |
| V3 | Kỹ thuật | Lập trình trang đích & form đặt hàng | Must | 8h | V2 | Frontend | Tốc độ tải < 2s, gửi đơn test thành công |
| V4 | Kiểm thử | Kiểm tra hiển thị & đo lường tracking | Must | 3h | V3 | QA | GA4 & Pixel ghi nhận đủ sự kiện |
| V5 | Vận hành | Chuẩn bị kịch bản CSKH khi mở bán | Should | 2h | V1 | CSKH | Hoàn tất tài liệu trả lời nhanh |

### Lộ trình thực hiện
- **Ngày 1 - 2:** Hoàn thành `V1`, bàn giao cho `V2` và `V5`.
- **Ngày 3 - 4:** Hoàn tất `V2` -> triển khai `V3`.
- **Ngày 5:** Chạy kiểm thử `V4`, dự phòng 5h xử lý lỗi phát sinh.

### Danh sách theo dõi GTD
- **Làm ngay (Next Actions):**
  - [ ] Chốt thông điệp chính (`V1`) trước 17:00 hôm nay.
- **Đang chờ (Waiting For):**
  - [ ] Chờ bộ ảnh studio độ phân giải cao từ đối tác chụp ảnh.
- **Lịch hẹn (Scheduled):**
  - [ ] Họp rà soát bản dựng cuối vào thứ Sáu lúc 10:00.
