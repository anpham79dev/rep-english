<p align="center">
  <img src="public/assets/readme-img.png" alt="rep-english" width="100%">
</p>


# rep-english

Web tĩnh luyện đọc, nói, viết trong 12 tuần, từ 4/1 đến 28/3/2027. Nghe thì luyện ở ngoài bằng sách và podcast. Đọc luyện bằng đề ETS, nói luyện bằng 15 đề của mình, nói và viết theo dạng TOEIC thì nhờ Gemini chấm. Làm bằng Svelte 5 và Vite. Không server, không đăng nhập. Dữ liệu nằm trong IndexedDB trên máy.

| Tài liệu | Có gì |
| --- | --- |
| README (file này) | Cách chạy, tính năng, danh sách file, cách thêm đề và câu hỏi |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Code chia thế nào, dữ liệu nằm ở đâu, các luồng chính |
| [docs/plan.md](docs/plan.md) | Plan bản 4. Đang chuyển dần từng tuần, thứ tự ở mục 58 |
| [docs/plan-eng.md](docs/plan-eng.md) | Plan bản 3: cách học, lịch từng ngày, ngữ pháp 15 đề |
| [CLAUDE.md](CLAUDE.md) | Quy tắc cho Claude Code khi sửa repo |

## Có gì

| Màn | Làm được gì |
| --- | --- |
| Hôm nay | Ba thẻ Đọc, Nói, Viết với việc kế tiếp. Các bước của buổi nói, tuần này, 15 đề |
| Luyện đề, Đọc | Chọn phần đọc, giới hạn giờ hoặc thi thử cả đề. Lọc đề theo độ khó ước tính. Đặt cờ, tô chữ, ghi chú, lưu từ, làm lại câu sai. Đề giấy của mình có thêm phiếu gõ đáp án phần nghe |
| Luyện đề, Nói | 9 câu theo TOEIC Speaking, không có câu tả ảnh, tự đếm giờ và ghi âm, Gemini chấm |
| Luyện đề, Viết | 3 câu dài theo TOEIC Writing: 2 email, 1 bài nêu ý kiến. Tự lưu khi đang viết, Gemini chấm |
| Nói 15 đề | Mỗi đề học 3 ngày: nói lần đầu, đọc bài mẫu, nói trọn |
| Ngữ pháp | 24 bài, 399 câu trắc nghiệm |
| Thống kê | Đúng sai theo ngày, Part hay sai, điểm nói và viết, bài ngữ pháp hay sai, chỗ bí |
| Câu đã lưu | Ôn câu theo lịch, tìm, sửa, lưu và mở bản sao |

## Chạy

```sh
npm install       # một lần
npm run dev       # mở http://localhost:3000
npm test          # test phần logic
npm run check     # kiểm kiểu, kiểm luật tầng, rồi chạy test
npm run build     # ghi ra dist/
```

Cần Node 24 trở lên. Muốn dùng các nút cào thì chạy thêm `npm install` một lần trong `tools/crawler`.
Giữ cổng 3000, vì dữ liệu gắn với địa chỉ. Bản trên Vercel có dữ liệu riêng, chuyển qua lại bằng bản sao ở màn Câu đã lưu.

Ra phiên bản mới, sau khi đã commit hết: `npm version patch` (hoặc `minor`, `major`). Lệnh này chạy `npm run check`, build, tăng số trong `package.json`, commit, tạo tag và push. App hiện đúng số đó.

Đưa lên Vercel: tạo dự án từ repo này, `vercel.json` đã có sẵn lệnh build.
Ghi âm trên điện thoại cần HTTPS nên phải thử qua bản trên Vercel.

## File

| File | Việc |
| --- | --- |
| `src/App.svelte` | Khung chung: thanh bên, thanh trên, màn hình, lớp phủ, hộp hỏi, thông báo |
| `src/app.svelte.js` | Trạng thái và hành động, cả web dùng chung một đối tượng `app` |
| `src/screens/` | Các màn hình: Hôm nay, Luyện đề, Nói 15 đề, Ngữ pháp, Thống kê, Câu đã lưu |
| `src/overlays/` | Lớp phủ: cách dùng, chọn phần và làm đề, thêm đề, thi nói, viết bài, điểm nói và viết, các bước của buổi nói, nói, ôn câu, gửi Gemini, rảnh tay, lịch, chi tiết đề |
| `src/components/` | Phần dùng chung: `Menu`, `Topbar`, `PageHead`, `Button`, `Panel`, `Icon`, `Thumb`, `Pips`, `DayStrip`, `StepPage`, `TaskPrompt`, `Wave`, `Corrections`... |
| `src/lib/core.js` | Logic thuần: chia phần và chấm đề, số liệu thống kê, chọn buổi, lịch ôn, tiến độ, streak, tách kết quả Gemini, chấm bài nói và viết, lọc câu, so từ, ghép bản sao |
| `src/lib/store.js` | IndexedDB, lưu và mở bản sao, chia sẻ file |
| `src/lib/recorder.js`, `voice.js` | Ghi âm, ghép nhiều bản ghi thành một file WAV. Đọc câu, nói để máy nghe, rảnh tay |
| `src/lib/grammar.js`, `labels.js`, `format.js` | 15 thẻ và 60 câu luyện nói. Chữ cố định. Định dạng ngày giờ |
| `src/lib/marks.js` | Tô chữ trong bài bằng CSS Highlight |
| `src/lib/tour.js` | Tour chỉ từng chỗ trên màn hình, dùng driver.js. Thêm hay sửa bước ở `STEPS` |
| `src/style.css` | Toàn bộ CSS và màu |
| `src/sw.js` | Mở từ bản đã lưu trên máy nên mất mạng vẫn chạy. Có bản mới thì app hiện nút Dùng ngay. `vite.config.js` tự điền danh sách file lúc build |
| `src/contracts/`, `core/`, `data/`, `jobs/`, `ai/`, `ui/`, `app/` | Code nền của bản 4, viết bằng TypeScript, chưa nối vào màn nào. Xem mục 10 trong ARCHITECTURE |
| `tools/check-imports.ts` | Kiểm mỗi tầng của code nền chỉ gọi tầng được phép |
| `public/content/` | Lịch 84 ngày, bài mẫu và gợi ý nói, 9 thẻ còn lại (`lessons/`), câu trắc nghiệm (`questions/`), bộ đề nói và viết (`tasks.json`), web chỉ đọc |
| `tools/crawler/` | Bộ cào. `vite-plugin.mjs` nối nó với các nút Cào đề, Cào đề mẫu ETS và Cào cả loạt khi chạy `npm run dev` |
| `public/assets/` | Tranh 15 đề tự vẽ, icon Lucide (ISC), một icon Tabler (MIT). Chữ Be Vietnam Pro (OFL) lấy từ `@fontsource` |

## Đề luyện thi

- **Đề ETS bạn có:** màn Luyện đề, nút Thêm đề. Chọn file PDF và dán đáp án. Đáp án có cả câu 1 đến 100 thì có thêm phiếu trả lời phần nghe.
- **Cào đề:** nút Cào đề, chỉ có khi chạy `npm run dev`. Lấy đề mẫu chính thức của ETS (60 câu), Learn English Feel Good (28 câu), ESL Lounge (14 bộ, 612 câu) và 990English (91 đề 200 câu và ETS 2016 Test 5 có 195 câu). Web chỉ dùng phần đọc của các đề này. Bộ cào còn ghép bài ESL Lounge với bài đọc tự soạn thành 2 đề mô phỏng 200 câu. Điều khoản của 990English cấm máy tự tải.
- **Nạp sẵn:** `npm run exams:sync` ghi đề cào được ra `tools/crawler/raw/exams.json`, lần sau mở `npm run dev` là có đề luôn. `npm run build:personal` đóng gói cả đề vào `dist/`, chỉ dùng trên máy mình, không đưa lên mạng.
- **Nói và viết:** 36 bộ tự soạn (12 nói, 24 viết) nằm trong `public/content/tasks.json`. Câu tả ảnh thì bỏ, vì web không còn ảnh. Tab Nói và Viết có nút cào thêm đề mẫu của ETS. Làm xong thì chép lời nhắn sang Gemini rồi dán câu trả lời về.
- **Không đưa đề vào `public/` hay lên git.** Các nguồn này không cho đăng lại, nên đề chỉ nằm trong IndexedDB của trình duyệt.
- **Bản sao** có đáp án và kết quả, không có PDF. Sang máy khác thì thêm lại file đó.

## Quy tắc dễ quên

- Tên file, hàm, biến và lớp CSS viết bằng tiếng Anh. Chữ trên màn hình và comment viết bằng tiếng Việt.
- Trạng thái đề, ngày đạt và streak đều tính từ các lần nói (`takes`), các phần đề đã nộp (`tests`) và bài nói, viết (`tasks`), không lưu riêng.
- Bỏ một lần nói, một câu hỏi hay một đề thì đánh dấu `discarded`, không xoá, để mở bản sao cũ không làm nó hiện lại.
- Mỗi mục có `updatedAt` là lần sửa cuối. Mở bản sao thì mục mới hơn thắng.
- `navigator.share()` phải được gọi ngay trong lần bấm, đừng `await` gì trước nó.

## Thêm câu trắc nghiệm

Cách nhanh: chạy `npm run dev`, mở màn Ngữ pháp, bấm Cào cả loạt, rồi duyệt từng lô ngay ở đó.

Làm tay thì vào `tools/crawler`, cài một lần bằng `npm install`.

```sh
node 1-download.mjs          # tải VOA và Tatoeba vào raw/, file có rồi thì bỏ qua
node 2-extract.mjs           # tách bài giảng
node 3-check-cards.mjs       # kiểm thẻ trong public/content/lessons với bài gốc
node 4-generate.mjs          # tạo câu
node 5-filter.mjs            # lọc
node 6-review.mjs export 5 6 # ghi prompt duyệt cho bài 5 và 6 vào work/review/
node 6-review.mjs import     # đọc các file .answer.txt, câu đạt vào approved.json
node 7-export.mjs            # ghi ra public/content/, kèm index.json đếm số câu
npm test
```

Nguồn: VOA Learning English (phạm vi công cộng) và Tatoeba (CC BY 2.0 France).
