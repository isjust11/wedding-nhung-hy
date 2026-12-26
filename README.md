# @eventlab/template-wedding-nhung-hy

Thiệp **Song hỷ nhung đỏ**.

- Slug: `wedding-nhung-hy`
- Demo host: `/template/wedding-nhung-hy`
- Assets: imported from `assets/` (bundled by Next via `transpilePackages`)

## Phim cưới

Đồng bộ lại `slots.schema.json` của mẫu trong trang quản trị để có trường `videos`.
Mỗi mục cần một `url` (link trực tiếp đến video MP4 hoặc link YouTube cho phép nhúng).
`title` và `poster` không bắt buộc. Video đầu tiên hiển thị nổi bật sau album.

```json
{
  "videos": [
    { "title": "Ngày mình hẹn ước", "url": "/media/film.mp4", "poster": "/media/cover.jpg" }
  ]
}
```

Đặt `videos` thành `[]` để ẩn mục phim và nút trên ảnh bìa. Nếu không có trường
`videos`, thiệp vẫn đọc `videoUrl` từ dữ liệu cũ. Hai video trong `sample.json`
chỉ dùng để xem thử mẫu.
