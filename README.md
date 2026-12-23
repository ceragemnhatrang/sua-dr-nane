# Landing page Dr. NANE

## Chạy thử
`npm install`, chép `.env.example` thành `.env.local`, rồi `npm run dev`.

## Google Sheets
1. Tạo Google Sheet, lấy ID trong URL.
2. Vào script.google.com, tạo dự án và dán `apps-script/Code.gs`.
3. Project Settings > Script Properties: thêm `SHEET_ID` và `SECRET`.
4. Deploy > Web app: Execute as **Me**, Who has access **Anyone**. Lấy URL /exec.
Mỗi lần sửa script phải tạo phiên bản triển khai mới.

## Vercel
Đưa mã lên GitHub, Import vào Vercel, khai báo các biến trong `.env.example` rồi Deploy.

## Việc cần làm trước khi bán
- Thay ảnh trong `public/images` (đổi đường dẫn ở `src/data/products.ts`), thêm ảnh Open Graph `src/app/opengraph-image.jpg` (1200x630).
- Điền hotline, địa chỉ, phí ship trong `src/data/products.ts`.
- Viết nội dung các chính sách (cuối `src/components/Shop.tsx`).
- Đặt một đơn thử thật và kiểm tra dòng trong Sheet.
- Giới hạn chống spam hiện lưu trong bộ nhớ (mức cơ bản); nếu bị spam, thêm CAPTCHA.
