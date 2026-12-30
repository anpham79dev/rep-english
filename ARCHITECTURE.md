# Kiến trúc EnglishGym

Tài liệu này nói code được chia thế nào, dữ liệu nằm ở đâu và đi qua những bước nào. Cách chạy và danh sách file nằm ở [README.md](README.md). Cách học và lịch học nằm ở [docs/plan-eng.md](docs/plan-eng.md).

## 1. Tổng quan

```text
┌──────────────────────── Trình duyệt ─────────────────────────┐
│  App.svelte                                                  │
│   ├─ screens/   màn hình        ┐ đọc trạng thái, gọi hàm    │
│   └─ overlays/  lớp phủ         ┘        │                   │
│                                          ▼                   │
│                          app.svelte.js (một đối tượng app)   │
│                           │         │              │         │
│                      core.js     store.js     recorder.js    │
│                    luật, chấm   IndexedDB     voice.js       │
└──────┬──────────────────────────────────────────────┬────────┘
       │ đọc file tĩnh                                │ người dùng tự chép, dán
       ▼                                              ▼
  public/content/ (Vercel)                       Gemini web hoặc app

Chỉ khi chạy npm run dev:
  nút Cào ──► /api/crawl, /api/exams, /api/tasks ──► tools/crawler/
```

- **Không có server.** Bản build chỉ là file tĩnh. Mọi dữ liệu học nằm trong IndexedDB của trình duyệt.
- **Web không gọi AI.** Web soạn lời nhắn, người dùng gửi Gemini rồi dán câu trả lời về.
- **Một người dùng.** Không có đăng nhập, đồng bộ hay phân quyền.

## 2. Các lớp

| Lớp | Được làm | Không được làm |
| --- | --- | --- |
| `src/screens/`, `src/overlays/`, `src/components/` | Đọc `app`, gọi hàm của `app`, giữ trạng thái nhỏ của riêng mình như bộ lọc | Ghi IndexedDB, tự đặt luật tính điểm |
| `src/app.svelte.js` | Giữ mọi trạng thái và hành động, nối các lớp dưới với nhau | Chứa phép tính có thể đặt ở `core.js` |
| `src/lib/core.js` | Tính toán thuần: lịch, chấm điểm, thống kê, soạn và tách lời nhắn Gemini, ghép bản sao | Đụng DOM, mạng hay IndexedDB |
| `src/lib/store.js` | Đọc, ghi IndexedDB, xuất và mở bản sao, chia sẻ file | Biết gì về màn hình |
| `src/lib/recorder.js`, `voice.js`, `marks.js` | Ghi âm và ghép WAV. Đọc và nghe tiếng Anh. Tô chữ | Lưu dữ liệu |

`core.js` là file duy nhất có unit test, nên luật mới đặt ở đó.

## 3. Màn hình và lớp phủ

`app.screen` là màn đang mở: `home`, `exams`, `topics`, `grammar`, `stats`, `sentences`. Máy tính có thanh bên đủ 6 màn, gập lại được. Điện thoại hiện 5 tab ở đáy, `sentences` mở từ màn Nói 15 đề. `Topbar` có nút nền sáng tối và cỡ chữ. Mỗi màn mở đầu bằng `PageHead`.

`app.overlay` là lớp phủ đang mở, chỉ có một lớp mỗi lúc. `Overlay.svelte` chọn component theo tên này.

| Nhóm | Lớp phủ |
| --- | --- |
| Buổi nói 15 đề | `step`, `speak`, `send`, `review`, `finished` |
| Đề đọc | `examSetup`, `exam`, `testForm` |
| Nói và viết TOEIC | `speaking`, `writing`, `taskResult` |
| Khác | `calendar`, `topic`, `handsFree`, `guide` |

`app.close()` là lối ra chung: dừng tiếng, lưu bài thi đang làm, bỏ lượt thi nói dở. Lớp phủ mới có việc phải dọn thì thêm vào đây.

## 4. Dữ liệu

### 4.1. IndexedDB `englishgym`

| Kho | Mỗi mục là | Trường chính |
| --- | --- | --- |
| `topics` | Nội dung của một đề nói | `name`, `en`, `passage`, `questions`, `words`, `stuckSentences`, `listenAnswers` |
| `takes` | Một lần nói | `topicId`, `kind` (1, 2, 3 hoặc `recheck`), `date`, `seconds`, `stuckCount`, `transcript`, `mistakes`, `sentences` |
| `sentences` | Một câu để ôn | `kind` (`stuck`, `grammar`, `word`, `phrase`), `topicId`, `vi`, `en`, `level`, `dueDate`, `hidden` |
| `questions` | Lịch sử làm một câu ngữ pháp | `lesson`, `attempts`, `correctCount`, `lastCorrect`, `history` theo ngày |
| `tests` | Một đề | `name`, `key`, `items`, `script`, `answers`, `done`, `spent`, `past`, `flags`, `marks` |
| `tasks` | Một lần nói, viết, hoặc một bộ đề cào về. Mục `dictation` là của bản cũ, vẫn tính vào ngày học | `kind` (`speaking`, `writing`, `dictation`, `set`), `setId`, `numbers`, `texts`, `review`, `date` |
| `audio` | File, không vào bản sao | Xem bảng dưới |

Câu gặp trong đề có `topicId` bằng 0 vì không thuộc đề nói nào.

| Khoá trong `audio` | Nội dung |
| --- | --- |
| `<takeId>` | Bản ghi một lần nói, mỗi đề giữ bản đầu và bản cuối |
| `draft` | Bản nháp, lưu lại 5 giây một lần khi đang ghi |
| `<testId>:pdf` | PDF của đề. `<testId>:audio` là file nghe của bản cũ, không dùng nữa |
| `task-<taskId>:<số câu>` | Bản ghi từng câu thi nói |

### 4.2. localStorage

Khoá có tiền tố `eg:`. Đây là thứ mất cũng không sao và không vào bản sao: `stepsDone` (bước đã xong trong ngày), `choice` (buổi tự chọn), `quizDraft`, `draft:<setId>` (bài đang viết dở), `guideSeen`, `lastBackup`, `look` (nền sáng tối, cỡ chữ, thanh bên gập).

### 4.3. Quy tắc

- **Ghi qua `app.save({ tests: [...] })`.** Hàm này ghi mọi kho trong một transaction, rồi thay cả mảng trong `app`. Các mảng là `$state.raw`, sửa thẳng một mục thì màn hình không đổi.
- **Không lưu thứ tính ra được.** Trạng thái đề, ngày đạt, streak, điểm và thống kê đều tính lại từ `takes`, `tests`, `tasks`, `questions`.
- **Không xoá.** Bỏ một mục thì đặt `discarded`, để bản sao cũ không làm nó hiện lại. File trong `audio` thì xoá thật.
- **`updatedAt` là lần sửa cuối.** Mở bản sao thì so từng mục, mục mới hơn thắng.
- **Thêm kho mới:** thêm tên vào `STORES` trong `core.js`, `store.js` tự tạo. Thêm giá trị mặc định trong `mergeBackup` để bản sao cũ vẫn mở được.

### 4.4. Nội dung có sẵn

`public/content/` chỉ đọc và đi kèm bản build: `schedule.json` (lịch), `samples.json` (bài mẫu 15 đề), `lessons/`, `questions/`, `tasks.json` (bộ nói và viết), `credits.txt` (nguồn). Khi Gemini chưa viết bài cho một đề thì `topicOf()` dùng bài mẫu.

## 5. Luồng chính

### 5.1. Màn Hôm nay

`app.skills` dựng ba thẻ, mỗi thẻ một việc:

| Thẻ | Lấy từ |
| --- | --- |
| Đọc | `nextBlock()`: phần đọc chưa làm kế tiếp |
| Nói | `todayPlan()`: buổi chưa học kế tiếp trong lịch 15 đề |
| Viết | `nextTask()`: dạng câu viết chưa làm kế tiếp |

Việc luôn là "phần chưa làm kế tiếp", không gắn với ngày, nên lỡ một hôm không bị dồn. `studyDays()` cho biết ngày nào học kĩ năng gì. Tuần đủ 4 ngày học thì chuỗi dài thêm một.

### 5.2. Buổi nói 15 đề

```text
startSession ─► bước chưa xong ─► finishStep ─► bước kế ─► ... ─► finished
                    │
        speak ─► send (Gemini) ─► parseFeedback ─► takes, topics, sentences
```

Mỗi đề học ba ngày, các bước của từng ngày nằm ở `STEP_KEYS`. Bước đọc bài mẫu gồm cả hai câu hỏi hiểu bài (`ReadingQuestion`), điểm vẫn lưu ở `listenAnswers` và `listenScore` như bản cũ. `parseFeedback` thiếu phần nào thì báo và không lưu gì.

### 5.3. Làm đề đọc

```text
openExamSetup ─► startExam ─► mergeBlocks ─► openExam ─► submitExam ─► gradeBlock
 chọn phần,       làm lại thì    gộp nhiều      phòng thi     doneTimes chia
 giờ, chế độ      cất kết quả    phần làm một                 giờ về từng phần
                  cũ vào past
```

- Đề 200 câu chia thành 8 phần (`BLOCKS`). Đề có `format: 'toeic-lr'` và đề mô phỏng `gym-mock-*` thì chia theo 7 Part (`MOCK_PARTS`), cộng lại đúng 120 phút. `blocksOf()` chỉ đưa ra phần đọc. Đề giấy, tức đề không có `items` và `script`, thì có thêm phần nghe để gõ đáp án. Kết quả nghe đã làm ở bản cũ vẫn tính vào thống kê và ngày học. Phòng thi luôn chạy trên một khối, kể cả khi làm nhiều phần hay cả đề. Kết quả vẫn lưu theo từng phần trong `done`.
- **Luyện tập:** lưu được từ, thoát ra thì lần sau làm tiếp.
- **Thi thử:** cả đề, hết giờ tự nộp.
- **Làm lại câu sai** (`retry`) chỉ để luyện, không ghi vào kết quả.
- **Tô và ghi chú:** `marks` giữ vị trí chữ trong phần tử có `data-mark`. `marks.js` vẽ bằng CSS Highlight, không chèn thẻ mới vào nội dung Svelte đang giữ. Trình duyệt không hỗ trợ thì chữ không có màu, ghi chú vẫn lưu.
- Đề nạp vào đi qua `textOnly()` để bỏ ảnh. Lời giải ở `explanation`.
- `level` (Cơ bản, Trung bình, Nâng cao) ước tính từ số từ của bài đọc và lời thoại, dùng để lọc danh sách.

### 5.4. Nói và viết TOEIC

Mọi bộ đề, tự soạn hay cào về, dùng chung một dạng:

```text
{ id, kind: 'speaking' | 'writing', name,
  items: { <số câu>: { text, intro, info, words, task, scene } } }
```

Câu có `scene` là câu tả ảnh của bản cũ, `scene` tả hình bằng chữ. `taskGroups()` bỏ qua các câu này và câu bị thiếu. Chúng còn trong dữ liệu để mở lại được bài đã làm.

- **Nói:** `startSpeaking()` đi qua từng câu theo các chặng `read`, `listen`, `prepare`, `talk`. Thời gian lấy từ `speakingTimes()`. Mỗi câu lưu một bản ghi, cuối cùng `mergeToWav()` ghép thành một file WAV để chỉ phải gửi một lần. Thoát giữa chừng thì xoá các bản ghi của lượt đó.
- **Viết:** chữ đang gõ lưu ngay vào `localStorage`, nộp mới vào `tasks`.
- **Chấm:** `promptReview()` soạn lời nhắn, `parseReview()` tách câu trả lời thành điểm, câu sửa, bài mẫu và câu để ôn. Điểm vượt thang hoặc thiếu phần nào thì không nhận.

### 5.5. Ôn câu

Câu mới hẹn vào hôm sau. Bật ra được thì hẹn xa dần 1, 3, 7, 16, 35 ngày, chưa được thì quay về đầu. Mỗi ngày nhiều nhất 25 câu.

## 6. Cào dữ liệu

`tools/crawler/vite-plugin.mjs` gắn các đường dẫn vào server của Vite. Plugin có `apply: 'serve'` nên không có trong bản build. Mọi lệnh cần header `x-englishgym`, để trang web khác không gọi lén được.

| Đường dẫn | Chạy | Kết quả |
| --- | --- | --- |
| `/api/crawl` | Các bước `1-download` đến `7-export` | Câu ngữ pháp, ghi vào `public/content/questions/` |
| `/api/exams` | `exams.mjs`, `full-tests.mjs` (đề mô phỏng), `papers.mjs` (990English) | Đề nghe đọc, trả thẳng cho trình duyệt |
| `/api/tasks` | `tasks.mjs` | Đề mẫu nói và viết của ETS, chỉ lấy chữ, trả thẳng cho trình duyệt |

**Hai loại nguồn, hai cách xử lý:**

- VOA và Tatoeba cho đăng lại, nên câu ngữ pháp nằm trong repo.
- Đề luyện thi có bản quyền, nên chỉ nằm trong IndexedDB và `tools/crawler/raw/` (git bỏ qua). Không ghi vào `public/`, git hay bản đưa lên mạng.

`npm run exams:sync` ghi đề nghe đọc đã cào ra `raw/exams.json`. Có file này thì `npm run dev` tự nạp đề lúc mở web (`loadPersonalExams()`). File được tải riêng qua URL, không nằm trong mã JS. `npm run build:personal` đóng gói luôn đề vào `dist/`, nên **chỉ dùng trên máy mình, không đưa lên mạng**.

## 7. Build và chạy ngoại tuyến

- `vite.config.js` build ra `dist/`, rồi điền danh sách file và mã băm nội dung vào `sw.js`.
- `sw.js` mở app từ bản đã lưu trước, nên mạng treo hay mất vẫn vào được ngay. Bản mới tải ngầm rồi chờ. `watchForUpdate()` trong `main.js` thấy bản chờ thì đặt `app.waitingUpdate`, màn hình hiện "Có bản mới". Bấm Dùng ngay thì bản mới thay bản cũ và trang tải lại. Đang mở lớp phủ thì chưa hiện, để không ngắt bài đang làm.
- Chạy `npm run dev` thì service worker bị gỡ.
- Vercel chạy `npm run build` theo `vercel.json`. Ghi âm cần HTTPS hoặc `localhost`.
- Giữ cổng 3000 khi chạy trên máy, vì IndexedDB gắn với địa chỉ. Đổi cổng là không thấy dữ liệu cũ. `localhost` và bản trên Vercel cũng là hai kho riêng, chuyển qua lại bằng bản sao.

## 8. Kiểm tra

| Lệnh | Kiểm gì |
| --- | --- |
| `npm test` | Luật trong `core.js` và code nền của bản 4 |
| `npm run check` | Kiểu dữ liệu, luật tầng, rồi `npm test` |
| `cd tools/crawler && npm test` | Tách bài giảng, lọc câu, đọc đề ETS |
| `npm run build` | Lỗi biên dịch |

Giao diện, ghi âm và giọng đọc không có test tự động. Sửa giao diện thì xem lại ở 360px và 1280px, cả nền sáng và tối.

## 9. Vì sao làm vậy

| Quyết định | Lý do |
| --- | --- |
| Không có server | Một người dùng, web không tự gọi AI, nên không còn việc cho server |
| Dán qua lại với Gemini | Không tốn tiền API. Đổi lại mỗi lần chấm mất vài thao tác |
| Lời nhắn dùng dòng `a => b`, không dùng JSON | Chép JSON trên điện thoại dễ thiếu ngoặc, sai cũng khó sửa tay |
| Một đối tượng `app` | Các màn dùng chung gần hết trạng thái, chia nhiều store thì phải nối lại với nhau |
| Lịch ôn cố định | Vài trăm câu thì không cần thuật toán phức tạp |
| Không quy điểm ra thang 990 | Cách quy đổi thay đổi theo từng đề, số tự tính dễ gây hiểu nhầm |

## 10. Code nền của bản 4

Viết bằng TypeScript, đi kèm [docs/plan.md](docs/plan.md). Đã có test, chưa màn nào dùng. App vẫn chạy trên `app.svelte.js` và kho `englishgym`. Kho mới tên `englishgym4`, tách hẳn kho cũ.

| Thư mục | Việc |
| --- | --- |
| `src/contracts/` | Dạng dữ liệu dùng chung: bài, sự kiện, việc chờ |
| `src/core/` | Luật thuần: chấm câu, nhóm lỗi, mức, hạn mức |
| `src/data/` | Kho `englishgym4`. `record()` ghi một sự kiện và cộng luôn số liệu trong một transaction, `rebuild()` tính lại từ đầu |
| `src/jobs/` | Hàng đợi việc chạy ngầm, hỏng thì hẹn làm lại |
| `src/ai/` | Gọi Gemini, kiểm câu trả lời, nhớ kết quả |
| `src/worker.ts`, `src/calc.ts` | Việc tính nặng chạy ở luồng riêng |
| `src/ui/`, `src/app/` | Danh sách dài, khung bắt lỗi từng phòng. `ROOMS` đang trống |

Tầng nào được gọi tầng nào do `tools/check-imports.ts` kiểm. Sự kiện chỉ ghi thêm, không sửa. Muốn bỏ một việc thì ghi sự kiện `void`.
