# FitPlan VN

Ứng dụng tập gym tiếng Việt, ưu tiên điện thoại, cài được lên màn hình chính (PWA) và dùng được khi mất mạng.
React 19, Vite, TypeScript, Tailwind CSS 4, lucide-react, recharts. Tài khoản và đồng bộ dùng Supabase.

## Chạy

Cần Node.js 22.18 trở lên.

```bash
npm install
npm run dev        # mở http://localhost:5173
npm run build      # kiểm tra TypeScript rồi build ra dist/
npm run preview    # chạy thử bản build (có PWA)
npm test           # kiểm tra công thức, thực đơn, dữ liệu
npm run prompts    # xuất lại câu lệnh tạo video vào docs/
```

## Đưa lên mạng

Supabase giữ tài khoản và dữ liệu. Trang web cần một chỗ đặt riêng, ví dụ Netlify:

1. Trên Netlify, tạo dự án mới từ kho GitHub này. Lệnh build và thư mục đã khai sẵn trong `netlify.toml`.
2. Mở link HTTPS nhận được trên điện thoại rồi chọn **Thêm vào màn hình chính**.
3. Khai link đó cho Supabase theo [docs/SUPABASE.md](docs/SUPABASE.md) để thư xác nhận mở đúng trang.

## Cấu trúc

```
src/
  types/        kiểu dữ liệu dùng chung
  data/         exercises.ts, plans.ts, foods.ts, menus.ts, demo.ts, videoPrompts.ts
  lib/          tính toán thuần: health (BMI/BMR/TDEE/macro), menu, workout, date, video
  services/     lưu trên máy (localStorage) và đồng bộ Supabase (cloud.ts)
  store/        AppProvider (trạng thái), CloudProvider (tài khoản), TimerProvider (đồng hồ nghỉ)
  components/   nút, modal, điều hướng, trình phát video
  features/     account, profile, workout, library, nutrition, progress
supabase/       bảng dữ liệu và luật truy cập
public/videos/  video 3D: nam/ và nu/ (.mp4, ảnh bìa .jpg)
```

## Video hướng dẫn

Mỗi bài trong giáo án có video 3D riêng cho nam và nữ, kèm mũi tên chỉ chỗ đặt tay, chân và hướng chuyển động:

- `public/videos/nam/<id>.mp4` và `public/videos/nu/<id>.mp4` (mỗi bên đủ 39 bài), ảnh bìa là file `.jpg` cùng tên.
- Danh sách bài có video nằm ở `src/data/guideVideos.ts`. App chọn bản theo giới tính trong hồ sơ, bài chỉ có một bản thì dùng bản đó.

Muốn thay video của một bài, có hai cách:

- **Ghi đè**: chép file mới lên file cũ, giữ nguyên tên.
- **Video riêng của phòng gym**: chép file vào `public/videos/`, rồi thêm `videoFile: 'videos/hip-thrust.mp4'` cho bài đó trong `src/data/exercises.ts`. File này được ưu tiên hơn video 3D. Nên nén dưới 5 MB.

Link YouTube (`videoUrl`) hiện dưới video để xem người thật tập. Video cần mạng để phát, phần còn lại của app chạy offline.

Mô hình cơ thể dùng dữ liệu BodyParts3D © DBCLS, giấy phép CC BY 4.0, đã chỉnh sửa. Dòng ghi nguồn này có sẵn ở góc video và trong trang Hồ sơ, cần giữ lại khi đăng.

## Các con số trong app

- BMR theo Mifflin-St Jeor, TDEE = BMR × 1,2 / 1,375 / 1,55 / 1,725.
- Cơ to: TDEE + 300 kcal, đạm 2 g/kg. Slimfit: TDEE − 350 kcal, đạm 1,8 g/kg. Béo 25% calo, còn lại là tinh bột. Đạm tối đa 35% calo.
- Không cắt calo khi người dùng dưới 18 tuổi hoặc BMI dưới 18,5. Không đặt mục tiêu dưới 1.200 kcal (nữ) hoặc 1.500 kcal (nam).
- Giá trị dinh dưỡng trong `foods.ts` là số tham khảo.

Tài khoản và đồng bộ: xem [docs/SUPABASE.md](docs/SUPABASE.md).
