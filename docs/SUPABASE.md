# Tài khoản và đồng bộ

Không đăng nhập thì app vẫn chạy như cũ, dữ liệu nằm trong trình duyệt. Đăng nhập rồi thì dữ liệu được lưu thêm trên Supabase và hiện trên mọi máy dùng chung tài khoản.

Dự án: `fitplan-vn`, khu vực Singapore, gói miễn phí. [Mở bảng điều khiển](https://supabase.com/dashboard/project/pvopxzrujfbwvshkhscz)

## Cần chỉnh trong bảng điều khiển

1. **Địa chỉ app**: mở [URL Configuration](https://supabase.com/dashboard/project/pvopxzrujfbwvshkhscz/auth/url-configuration), điền `https://dangnguyenhuynhhuy-collab.github.io/fitplan-vn/` vào **Site URL** và thêm vào **Redirect URLs**. Thiếu bước này thì link trong thư xác nhận và thư đặt lại mật khẩu mở sai trang.
2. **Gửi thư cho người dùng**: dịch vụ thư có sẵn chỉ gửi tới email của thành viên dự án Supabase. Người khác sẽ không đăng ký được cho đến khi làm một trong hai cách:
   - Khai máy chủ thư riêng ở [SMTP Settings](https://supabase.com/dashboard/project/pvopxzrujfbwvshkhscz/auth/smtp). Nên dùng cách này khi mở cho nhiều người.
   - Tắt **Confirm email** ở [Sign In / Providers](https://supabase.com/dashboard/project/pvopxzrujfbwvshkhscz/auth/providers). Nhanh, nhưng ai cũng đăng ký được bằng email không phải của mình, và người quên mật khẩu không nhận được thư.

Gói miễn phí tạm dừng dự án nếu cả tuần gần như không có ai dùng. Khi đó app vẫn chạy bằng dữ liệu trên máy; vào bảng điều khiển bấm **Resume project** để đồng bộ lại.

## Cách hoạt động

- Trạng thái app được chia thành mục nhỏ (`src/lib/entries.ts`), ví dụ `profile`, `water/2027-01-01`, `sessions/<id>`. Mỗi mục là một dòng trong bảng `app_entries`.
- Máy luôn ghi vào localStorage trước, ghi sổ mục vừa sửa (`src/services/cloudMeta.ts`) rồi gửi sau 1,5 giây. Mất mạng thì gửi khi có mạng lại.
- Hai máy sửa hai mục khác nhau thì giữ cả hai. Cùng một mục thì bản sửa sau được giữ, kể cả khi bản cũ gửi lên muộn hơn.
- Đăng xuất sẽ xóa dữ liệu khỏi máy đó, bản trên tài khoản vẫn còn.

## Bảo mật

- Luật truy cập (RLS) chỉ cho mỗi người đọc và ghi dữ liệu của chính mình. Người chưa đăng nhập không đọc được gì.
- Khóa trong `src/services/cloudConfig.ts` là khóa công khai, được phép nằm trong mã. Không bao giờ đưa khóa `secret` hoặc `service_role` vào kho này.

## Dùng dự án Supabase khác

Chạy file trong `supabase/migrations/` trên dự án mới, rồi đặt hai biến `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY` trước khi build.
