# Plan EnglishGym 3.0: nghe, đọc, nói và viết

Bản sửa 27/12/2026. Một web nhỏ, miễn phí, chỉ một mình dùng, luyện bốn kĩ năng ngang nhau: nghe, đọc, nói và viết. Nghe và đọc luyện bằng đề ETS. Nói luyện bằng 15 đề của chính mình. Viết luyện theo dạng TOEIC Writing. Đích đến ngày 28/3/2027 là làm trọn một đề ETS 200 câu, điểm cao hơn lần đầu ở cả nghe lẫn đọc, và nói trọn 2 phút về từng đề.

| Phần | Có gì | Dùng khi nào |
| --- | --- | --- |
| [1. Kế hoạch](#phần-1-kế-hoạch) | Cách học, luyện đề ETS, web, thống kê, prompt cho Gemini, lộ trình | Đọc trước 4/1 |
| [2. Lịch hằng ngày](#phần-2-lịch-hằng-ngày) | 93 ngày kèm link học | Từ 26/12. Từ 4/1 thì web tự hiện |
| [3. Ngữ pháp 15 đề](#phần-3-ngữ-pháp-15-đề) | Bốn quy tắc gốc, 15 thẻ, 60 câu luyện | Từ 26/12. Lúc build thì chép vào `grammar.js` |
| [4. Kiểm tra 20 câu](#phần-4-kiểm-tra-20-câu) | Bài kiểm tra và đáp án | 26/12 và 28/3 |
| [5. Cào bài](#phần-5-cào-bài) | Cào, lọc và duyệt câu, chạy bằng một nút | Lúc nào thiếu bài |
| [6. File lich.json](#phần-6-file-lichjson) | Lịch gốc cho web đọc | Khi sửa lịch |

## Phần 1: Kế hoạch

### Vấn đề và mục tiêu

Có hai vấn đề. Muốn nói mà không bật ra được câu, vì thiếu câu dùng được ngay và mất gốc ngữ pháp. Bài TOEIC gần nhất cũng mất nhiều điểm nhất ở ngữ pháp. Bản plan trước dồn gần hết thời gian vào nói, nên bản này cho nghe, đọc, nói và viết mỗi thứ một việc mỗi ngày.

- **Mục tiêu nghe đọc:** đề ETS cuối đúng nhiều hơn đề ETS đầu ít nhất 10 điểm phần trăm, tính riêng nghe và đọc.
- **Mục tiêu nói:** nói được 15 đề, mỗi đề 2 phút, nhiều nhất 1 chỗ phải chen tiếng Việt.
- **Mục tiêu viết:** làm hết 3 bộ viết theo dạng TOEIC, bộ sau điểm cao hơn bộ đầu.
- **Thứ tự ưu tiên:** nghe, đọc, nói, viết ngang nhau. Ngữ pháp và từ vựng học ngay trong bài.
- **Thước đo chính:** nghe đọc đo bằng tỉ lệ đúng của từng Part. Nói đo bằng số chỗ bí, tức số lần phải chen tiếng Việt trong một lần nói. Viết và thi nói đo bằng điểm Gemini chấm, chỉ để tham khảo.
- **Đơn vị học:** một câu, gồm ý tiếng Việt và câu tiếng Anh nói được. Mỗi đề thêm 12 câu làm flashcard: 4 câu ngữ pháp, 4 câu có từ mới, 4 câu lấy từ chỗ bí.

**Điều kiện cố định**

- Không tốn thêm tiền. Chỉ có Gemini web Pro, không có API trả phí.
- Chỉ một người dùng, nên bỏ mọi thứ chỉ cần khi có nhiều người.
- Ngày bận chỉ có 15–20 phút, nên mỗi việc phải làm riêng được. Ngày bận làm một việc, việc còn lại chờ sang hôm sau.
- Người học không phải tự xét câu nào đúng ngữ pháp.
- Học trên điện thoại là chính, vẫn mở được trên máy tính. Dữ liệu nằm trong tay người học.

### Cách học: mỗi ngày bốn việc

| Kĩ năng | Mỗi ngày làm gì | Khoảng bao lâu |
| --- | --- | --- |
| Nghe | Một phần nghe của đề ETS, chấm điểm rồi xem lại câu sai | 9 đến 15 phút |
| Đọc | Một phần đọc của đề ETS, chấm điểm rồi xem lại câu sai | 8 đến 29 phút |
| Nói | Một ngày trong vòng 3 ngày của đề nói | 12 đến 15 phút |
| Viết | Một dạng câu của TOEIC Writing: viết câu theo ảnh, trả lời email hoặc viết bài nêu ý kiến, rồi nhờ Gemini chấm | 8 đến 30 phút |

Làm việc nào trước cũng được. Phần đề chưa làm không mất, hôm sau web đưa ra đúng phần đó.

**Vòng 3 ngày của phần nói**

| Ngày 1: nói lần đầu | Ngày 2: nghe và đọc | Ngày 3: nói trọn |
| --- | --- | --- |
| Đọc thẻ ngữ pháp của đề | Nghe bài mẫu, trả lời 2 câu hỏi | Nghe lại bài mẫu và nói theo |
| Nói 1 đến 2 phút, bí thì chen tiếng Việt, không dừng | Đọc bài mẫu, xem 4 từ mới | Nói hết giờ, không nhìn gì |
| Gemini đưa câu và bài mẫu | Nói lại đề, đếm chỗ bí | Gemini nghe lần cuối, đếm chỗ bí còn lại |
| Nói lại với câu đã sửa | Kiểm lại một đề cũ | |

Đạt hay chưa thì hôm sau vẫn sang đề tiếp theo. Câu cũ ôn xen kẽ sau 1, 3, 7, 16 và 35 ngày.

| Phần | Luyện bằng gì | Khi nào |
| --- | --- | --- |
| Ngữ pháp | Mỗi đề một điểm, xếp từ gốc lên. Thẻ giải thích tiếng Việt, câu trắc nghiệm và 4 câu Việt sang Anh | Ngày 1 đọc thẻ, 4 câu Việt sang Anh vào flashcard. Trắc nghiệm làm lúc rảnh |
| Từ vựng | 4 từ hay dùng lấy từ bài nghe đọc, học trong cả câu và kèm họ từ, ví dụ improve, improvement | Ngày 2, sau đó ôn dần |
| Nói | Đề 1 đến 5 nói 1 phút, từ đề 6 nói 2 phút. Ôn câu thành tiếng. Ngày 3 rảnh thì hỏi đáp 5 phút với Gemini Live | Cả 3 ngày |
| Nghe | Part 1 đến 4 của đề ETS, bấm giờ. Thêm bài mẫu khoảng 1 phút của đề nói | Mỗi ngày một phần |
| Đọc | Part 5 đến 7 của đề ETS, bấm giờ | Mỗi ngày một phần |
| Viết | Chưa luyện riêng | Sau 28/3 |

- **Thế nào là đạt:** nói hết giờ và chỉ còn 0 hoặc 1 chỗ bí. Dừng sớm thì chưa tính, vì nói ít thì đương nhiên ít bí.
- **Kiểm lại đề cũ:** đề đã đạt thì 2 tuần sau nói lại đủ 2 phút, làm chung vào ngày 2 của đề đang học. Đề chưa đạt, hoặc kiểm lại bị trượt, thì học lại vào ngày dự phòng.
- **Nội dung ngữ pháp đã viết sẵn:** 15 thẻ và 60 câu luyện nằm ở [phần 3](#phần-3-ngữ-pháp-15-đề). Web dùng đúng nội dung này, không để Gemini giảng lại mỗi lần một kiểu.
- **Vì sao học quy tắc rõ ràng:** gộp 34 nghiên cứu lại thì [dạy thẳng quy tắc hiệu quả hơn để tự ngấm](https://www.degruyterbrill.com/document/doi/10.1075/sibil.48.18goo/html).
- **Vì sao chỉ 12 câu mỗi đề:** tính thử theo lịch thật, nếu quên 1 trong 4 câu thì mỗi ngày ôn khoảng 20 câu, chừng 3 phút. Mỗi đề mà thêm từ 16 câu trở lên thì câu cũ dồn lại không ôn kịp.
- **Ngày rảnh:** làm thêm một phần ở màn Luyện đề, chọn Part đang sai nhiều nhất. Muốn đọc sâu hơn thì mở link “Luyện thêm” trong thẻ, học miễn phí ngay trên trang British Council. Chưa dùng sách English Grammar in Use trong [lộ trình 12 tháng](https://claude.ai/artifact/7aMjWLdPKQBUkW8qrL72gT), vì sách đó [viết cho trình độ B1 đến B2](https://englishpages.cambridge.org/en/celebrating-40-years-of-grammar-in-use).
- **Mỗi tuần một lần, 30 phút với đồ thật:** 15 phút đọc một trang docs tiếng Anh đang cần cho công việc, 15 phút xem một video người thật nói, lần đầu tắt phụ đề.
- **Giọng máy có dùng được không:** một nghiên cứu nhỏ cho kết quả người học tiếng Anh [thấy giọng máy dễ hiểu ngang giọng người](https://scholarspace.manoa.hawaii.edu/items/c348d05b-9168-40ee-8d81-462bee567dbe). Nhưng phỏng vấn là nghe người thật, nên vẫn cần video mỗi tuần.
- **Vì sao lặp lại một đề:** nghiên cứu thấy [nói lại cùng một đề giúp trôi chảy hơn](https://eprints.lancs.ac.uk/78248/1/Taskrepetion_SSLA_Authorversion.pdf) ở mọi trình độ, nhưng [trôi chảy hơn chứ không đúng hơn](https://discovery.ucl.ac.uk/10128571/1/LTR2021.pdf). Vì vậy mỗi lần vẫn sửa 2 lỗi, ưu tiên lỗi thuộc điểm ngữ pháp đang học.

### Luyện đề ETS

Đề 200 câu chia thành 8 phần, mỗi ngày một phần nghe và một phần đọc, nên 4 ngày xong một đề. Web bấm giờ, chấm điểm, tô câu sai và giữ bài đang làm dở.

| Phần nghe | Câu | Phút | Phần đọc | Câu | Phút |
| --- | --- | --- | --- | --- | --- |
| Part 1 và 2 | 1 đến 31 | 13 | Part 5 | 101 đến 130 | 13 |
| Part 3, nửa đầu | 32 đến 49 | 9 | Part 6 | 131 đến 146 | 8 |
| Part 3, nửa sau | 50 đến 70 | 11 | Part 7, bài đơn | 147 đến 175 | 29 |
| Part 4 | 71 đến 100 | 15 | Part 7, bài đôi và ba | 176 đến 200 | 25 |

Đề 200 câu cào về thì chia theo đúng 7 Part, cả đề 120 phút.

**Lấy đề từ đâu**

| Nguồn | Có gì | Cách lấy |
| --- | --- | --- |
| Đề ETS bạn có | Đủ 200 câu mỗi đề, có file nghe | Bấm Thêm đề, chọn file nghe, file PDF, dán đáp án. Làm bằng sách giấy thì chỉ cần dán đáp án |
| [Đề mẫu chính thức của ETS](https://www.ets.org/toeic/test-takers/listening-reading/prepare/sample-test.html) | 60 câu đủ 7 Part, có đáp án và lời thoại, không có file nghe | Nút Cào đề. Web đọc lời thoại bằng giọng Mỹ, Anh, Úc, Canada của trình duyệt |
| [Learn English Feel Good](https://www.learnenglishfeelgood.com/exam-prep/toeic-practice.html) | 28 câu Part 5, 6, 7, có giải thích | Nút Cào đề |
| [ESL Lounge](https://www.esl-lounge.com) | 14 bộ, 612 câu Part 2 đến Part 7, có lời thoại, không có file nghe | Nút Cào đề |
| Đề mô phỏng | 2 đề 200 câu, ghép từ ESL Lounge và bài đọc tự soạn | Nút Cào đề |
| [990English](https://990english.com) | 91 đề 200 câu và một đề 195 câu, có ảnh và lời thoại, không có file nghe. Điều khoản của web cấm máy tự tải | Nút Cào đề |

- **Cần khoảng 10 đề ETS** cho 12 tuần, tức là một cuốn sách 10 đề.
- **Đề chỉ nằm trong trình duyệt trên máy,** không đưa vào repo và không lên Vercel, vì các nguồn này không cho đăng lại.
- **Nút Cào đề chỉ có khi chạy `npm run dev`.** Muốn làm đề trên điện thoại thì mở bản sao từ máy tính, rồi thêm lại file nghe và PDF, vì bản sao không kèm file.
- **Không cào:** 7ESL cấm lấy bài sang chỗ khác, Practice Test Geeks chặn máy tự tải, estudyme cấm máy đọc phần đề, các trang đăng lậu sách ETS thì vi phạm bản quyền.

**Hai cách làm:** Luyện tập thì chọn phần, được nghe lại, tô chữ, ghi chú và lưu từ. Thi thử thì làm cả đề một mạch, nghe một lần, hết giờ tự nộp. Nộp xong làm lại riêng các câu sai, lần làm lại không tính vào kết quả.

**Chép chính tả:** nghe từng câu trong lời thoại của đề hoặc bài mẫu, gõ lại, web chỉ ra từ nghe sót.

**Thi trọn đề**

| Đề | Khi nào | Cách làm |
| --- | --- | --- |
| Đầu vào | CN 3/1 | 200 câu, làm liền 8 phần của đề đầu trong 2 giờ |
| Giữa chặng | CN 28/2 | Như trên, đề chưa làm |
| Cuối | T7 27/3 | Như trên, đề chưa làm |

**Kết quả là tỉ lệ đúng của từng Part,** không quy ra thang 990, vì cách quy đổi thay đổi theo từng đề.

### Nói và viết theo dạng TOEIC

Có 3 bộ nói và 3 bộ viết tự soạn, cùng dạng câu và thời gian với đề của ETS. Nút Cào đề mẫu ETS lấy thêm một bộ mẫu, mỗi dạng một ví dụ.

| Nói | Câu | Chuẩn bị | Nói | Điểm mỗi câu |
| --- | --- | --- | --- | --- |
| Đọc to | 1, 2 | 45 giây | 45 giây | 0 đến 3 |
| Tả ảnh | 3, 4 | 45 giây | 30 giây | 0 đến 3 |
| Trả lời câu hỏi | 5 đến 7 | 3 giây | 15, 15, 30 giây | 0 đến 3 |
| Trả lời theo thông tin | 8 đến 10 | Đọc 45 giây, rồi 3 giây mỗi câu | 15, 15, 30 giây | 0 đến 3 |
| Nêu ý kiến | 11 | 45 giây | 60 giây | 0 đến 5 |

| Viết | Câu | Thời gian | Điểm mỗi câu |
| --- | --- | --- | --- |
| Viết câu theo ảnh | 1 đến 5 | 8 phút cả nhóm | 0 đến 3 |
| Trả lời email | 6, 7 | 10 phút mỗi câu | 0 đến 4 |
| Viết bài nêu ý kiến | 8 | 30 phút, nên từ 300 từ | 0 đến 5 |

Làm xong thì chép lời nhắn sang Gemini. Gemini trả về điểm từng câu, câu cần sửa, một bài mẫu và 4 câu hữu ích. Bốn câu đó vào danh sách ôn. Hình thì Gemini không thấy, nên lời nhắn kèm một dòng tả hình.

### Thống kê

Một màn riêng, trả lời ba câu: sai nhiều ở đâu, có tiến bộ không, làm lại câu nào.

| Phần | Cho biết gì |
| --- | --- |
| Ba con số | Số câu đã làm, tỉ lệ đúng, số câu đang sai |
| Cột theo ngày | 14 ngày gần nhất, mỗi ngày đúng và sai bao nhiêu câu |
| Part hay sai | Tỉ lệ sai của từng Part trong các đề đã làm |
| Nói, viết, chép chính tả | Điểm 8 lần gần nhất |
| Bài hay sai | Bài ngữ pháp xếp từ sai nhiều nhất, bấm vào là mở bài đó |
| Chỗ bí từng đề | Lần nói đầu so với lần gần nhất |
| Câu ngữ pháp đang sai | Danh sách kèm đáp án đúng, nút Làm lại câu sai |

### Các hướng đã cân nhắc

Chọn hướng 3. Web đủ nhỏ để làm trong một cuối tuần, nên làm luôn rồi dùng 14 ngày học thật để quyết định có đi tiếp không.

| Hướng | Được gì | Vướng gì | Kết luận |
| --- | --- | --- | --- |
| 1. Phát triển tiếp EnglishGym cũ | Dùng lại nhiều code | Dữ liệu xây quanh lỗi sai, trong khi cái thiếu là câu để nói. Cần server, database và API chỉ để phục vụ một người | Dừng |
| 2. Chỉ dùng Gemini và Google Sheet | Không phải code | Ôn câu và theo dõi chỗ bí bằng tay, dễ bỏ | Dùng tạm nếu build trễ |
| 3. Web nhỏ không server, tự bấm gửi Gemini | Miễn phí, đúng một cách học, ước chừng một cuối tuần là xong | Mỗi lần gửi Gemini mất vài thao tác | **Chọn** |
| 4. Extension tự động điều khiển Gemini web | Bớt vài thao tác | Có thể vi phạm điều khoản Google và bị khoá cả Gmail lẫn Drive. Mỗi 3 ngày chỉ gửi 2 lần nên không đáng | Bỏ |
| 5. Nói với bạn học hoặc đồng nghiệp | Miễn phí, có phản xạ thật, thứ AI không thay được | Phải hẹn lịch | Thêm từ 1/3. Thành hướng chính nếu không qua cửa 2 |

### Web gồm 6 màn hình

| Màn | Có gì |
| --- | --- |
| Hôm nay | Bốn thẻ Nghe, Đọc, Nói, Viết với việc của hôm nay. Bên dưới là các bước của buổi nói, tuần này học mấy ngày, 15 đề, nút Lịch và Cách dùng |
| Luyện đề | Bốn tab: Nghe và đọc, Nói, Viết, Chép chính tả. Nút Thêm đề, nút Cào đề khi mở trên máy tính |
| Nói 15 đề | 15 đề với số chỗ bí lần đầu và lần cuối, trạng thái, bản ghi đầu và cuối |
| Ngữ pháp | 24 bài lý thuyết và trắc nghiệm, nút Lấy bài mới, nút Cào cả loạt khi mở trên máy tính |
| Thống kê | Câu đúng sai theo ngày, Part hay sai, điểm nói và viết, bài ngữ pháp hay sai, chỗ bí từng đề |
| Câu đã lưu | Danh sách câu để ôn, tìm, sửa, nghe, lưu và mở bản sao. Trên điện thoại mở từ màn Nói 15 đề |

Khi ôn câu, tự chấm bằng hai nút: **Bật ra ngay** thì hẹn xa hơn, **Chưa** thì mai ôn lại. Câu mới vào danh sách ôn từ hôm sau: 4 câu chỗ bí vào khi dán kết quả ngày 1, 4 câu ngữ pháp và 4 câu từ mới vào khi xong ngày 2. Bật ra được ở bậc 35 ngày thì coi là thuộc, không hẹn nữa.

#### Lịch học nằm sẵn trong web

Mở web là thấy buổi của hôm nay, không phải mở lịch ở chỗ khác. Lịch 84 ngày từ 4/1 đến 28/3 nằm trong `public/content/schedule.json`, bản gốc ở [phần 6](#phần-6-file-lichjson).

- **Phần nói của hôm nay hiện gì:** tên đề, ngày mấy trong vòng 3 ngày, đúng lịch hay trễ mấy buổi. Dưới đó là các bước của buổi, rồi phần “Rảnh thì thêm” có link bấm vào học.
- **Buổi nào tính là xong:** buổi đã có một lần nói. Trong ngày web vẫn giữ nguyên các bước để làm tiếp, hôm sau mới sang buổi kế. Lấy từ các lần nói đã lưu, không phải đánh dấu tay.
- **Lỡ buổi:** hôm sau web đưa lại đúng buổi bị lỡ, các buổi sau tự lùi. Đến ngày dự phòng hoặc cuối tuần thì bù. Mỗi ngày nhiều nhất một buổi.
- **Ngày không dời:** Tết, ngày code, ngày có cửa, ngày hẹn nói với người. Muốn học thì bấm nút Học luôn buổi kế.
- **Nút Cả lịch:** 12 tuần, mỗi ngày một ô cho biết đã học, hôm nay, sắp tới hay nghỉ.
- **Ngày có cửa:** web hiện sẵn con số của cửa đó. Cửa 2 là số ngày đã nói, số đề giảm chỗ bí, số câu ngữ pháp bật ra được. Cửa 3 là số chỗ bí của 5 đề vừa nói và điểm nghe 5 bài gần nhất. Lần nói ở cửa 3 lưu loại kiểm lại.
- **Bài tập ngữ pháp trong kho:** kho chưa có bài thì mở link đi kèm.
- **Lấy ngày theo giờ máy** bằng `new Date().toLocaleDateString('sv')`. Dùng `toISOString()` thì trước 7 giờ sáng sẽ ra ngày hôm trước.

Lịch có 21 ngày bù được. Chạy giả lập 4.000 lần, cứ 5 ngày lỡ 1 ngày thì 97% số lần vẫn xong đủ 15 đề, 10 ngày lỡ 3 ngày thì còn 59%. Trễ nhiều hơn số ngày bù còn lại thì bỏ đề cuối, không học dồn.

Hai hàm dưới đây đặt trong `core.js`. Đã chạy thử, học đúng lịch thì khớp cả 84 ngày. Hàm thứ hai chỉ gọi ở ngày 2, hoặc ở ngày dự phòng khi đã học hết 45 buổi. Ra đề nào thì web thêm một bước kiểm lại đề đó, 2 phút.

```js
// takes: [{ de, loai, ngay }], de là topicId, loai là 1, 2, 3 hoặc 'kiemLai'
export function homNay(lich, takes, ngay) {
  if (ngay < lich.tu) return { kieu: 'chuaBatDau' }

  const daNoi = takes.filter(t => t.ngay === ngay && t.loai !== 'kiemLai').at(-1)
  const daHoc = new Set(takes.map(t => t.de + '-' + t.loai))
  const con = lich.buoi.filter(b => !daHoc.has(b.de + '-' + b.ngay))
  const tre = con.filter(b => daNoi ? b.duKien <= ngay : b.duKien < ngay).length
  const rieng = lich.ngayRieng[ngay]

  const coDinh = ['nghi', 'code', 'cua', 'hen'].includes(rieng?.loai)
  if (!daNoi && rieng && (coDinh || !tre)) return { ...rieng, kieu: rieng.loai, tre }

  const buoi = daNoi ? lich.buoi.find(b => b.de === daNoi.de && b.ngay === daNoi.loai) : con[0]
  if (!buoi) return { kieu: 'hetBuoi', tre }

  const them = [...buoi.them, ...(rieng?.them ?? [])]
  return { kieu: 'buoi', buoi, xong: !!daNoi, bu: !!rieng, tre, them }
}

// dat: { 1: '2027-01-06' } là ngày đạt của từng đề
export function deCanKiemLai(takes, dat, ngay) {
  const moc = new Date(ngay + 'T00:00Z')
  moc.setUTCDate(moc.getUTCDate() - 14)
  const han = moc.toISOString().slice(0, 10)
  const daKiem = new Set(takes.filter(t => t.loai === 'kiemLai').map(t => t.de))
  return Object.keys(dat).map(Number).find(de => dat[de] <= han && !daKiem.has(de))
}
```

| Tình huống để test | Web hiện |
| --- | --- |
| 4/1, chưa nói lần nào | Đề 1, ngày 1 |
| Bỏ 5/1, mở web ngày 6/1 | Đề 1, ngày 2, trễ 1 buổi |
| Vẫn trễ 1 buổi, mở web Thứ Bảy 9/1 | Buổi bù: đề 2, ngày 2 |
| 15/1, không trễ | Ngày dự phòng |
| 6/2, đang trễ 2 buổi | Nghỉ Tết |
| Vừa nói xong lần đầu của hôm nay | Vẫn buổi đó, đánh dấu đã nói, không đẩy thêm buổi |

#### Phần vui

Đúng ba thứ, nằm sẵn trong các màn hình trên. Chỉ thưởng khi đã làm bài hoặc đã nói, mở web lên xem không được tính.

| Thứ | Cách chạy | Ở màn |
| --- | --- | --- |
| Streak theo tuần | Tuần nào học đủ 4 ngày, kĩ năng nào cũng tính, thì chuỗi dài thêm 1. Mỗi tháng được nghỉ một tuần mà không đứt chuỗi, hai tuần Tết không tính | Hôm nay |
| Nghe lại mình | Đề vừa đạt thì web phát bản ghi ngày đầu, rồi bản mới nhất, kèm số chỗ bí giảm từ mấy xuống mấy | Hôm nay |
| Bộ 15 ô | Mỗi đề đạt thì lật một ô, có pháo giấy. Đủ 5, 10 và 15 ô thì được huy hiệu | Đề |

Tính streak theo tuần vì đứt chuỗi ngày một lần là dễ bỏ luôn. Dữ liệu lấy từ các bài đã làm, không phải lưu thêm gì.

### Học được gì từ các app khác

Xem 6 app và công cụ, lấy bốn thứ vừa miễn phí vừa ít code.

| Nơi học theo | Họ làm gì hay | Lấy về thế nào | Code |
| --- | --- | --- | --- |
| ELSA | [Tô màu chỗ nói chưa đúng](https://makeheadway.com/blog/elsa-speak-review/) để nói lại | **Nói để máy nghe:** nói câu flashcard, trình duyệt chép lại, từ nào máy không nghe ra thì tô đỏ | Khoảng 45 dòng |
| Pimsleur | [Bắt tự nhớ ra câu trước](https://thelinguist.uberflip.com/i/1539008/28) rồi mới cho nghe đáp án | **Rảnh tay:** web đọc câu tiếng Việt, chờ 4 giây, rồi đọc câu tiếng Anh. Ôn được khi rửa bát, đi bộ | Khoảng 25 dòng |
| Speak | [Học mẫu câu, lặp với từ mới, rồi nói chuyện thật](https://getfluently.app/blog/speak-app-review) | **Hỏi đáp 5 phút với Gemini Live** ở ngày 3 của mỗi đề | Không, chỉ cần prompt |
| YouGlish | [Cho nghe từ đó trong video người thật nói](https://www.ecml.at/fr/Resources/ICT-tools/InventoryID/200), miễn phí | Nút **Nghe người thật** cho từng từ trong câu, mở YouGlish | 1 đường link |
| Duolingo | [Cho nghỉ mà không mất streak](https://blog.duolingo.com/how-duolingo-streak-builds-habit) | Đã có ở phần vui | Đã tính |
| MochiMochi | Nhắc ôn đúng lúc sắp quên | Đã có lịch 1, 3, 7, 16, 35 ngày | Đã tính |

- **Nói để máy nghe** bù đúng chỗ người học không tự biết mình nói đúng chưa. [Chrome và Safari hỗ trợ](https://caniuse.com/mdn-api_speechrecognition_speechrecognition), Firefox thì chưa, máy nào không có thì ẩn nút. Đây không phải chấm phát âm: máy nghe ra chỉ có nghĩa là người khác có khả năng hiểu. Tuỳ trình duyệt, giọng nói có thể được gửi lên máy chủ để nhận dạng.
- **Gemini Live** [nhận hai ngôn ngữ trong cùng cuộc nói chuyện](https://blog.google/products/gemini/gemini-live-extensions-language-expansion/), nên bí thì chen tiếng Việt được ngay lúc đang nói. Tính năng này [miễn phí trên Android](https://www.androidcentral.com/apps-software/gemini-live-is-available-for-free-on-android-phones).
- **Không lấy:** bảng xếp hạng, mạng sống, chấm phát âm từng âm. Phần cuối cần dịch vụ trả tiền.

**Prompt cho Gemini Live**

```text
Let's practice speaking for 5 minutes. You are a friendly interviewer.
Topic: my weekend.
Ask me one short question at a time in simple English, then wait for my answer.
If I switch to Vietnamese, give me one short English sentence I could say, ask me to repeat it, then go on.
Do not correct small mistakes while we talk.
At the end, tell me 2 sentences I should say better.
```

#### Cách làm bốn tính năng này

**1. Nghe người thật, làm trong đợt build 2 và 3/1**

- Mỗi từ trong câu là một link `https://youglish.com/pronounce/TỪ/english/us`, mở tab mới.
- Tìm theo từ, không tìm cả câu, vì câu tự đặt thì khó có video nào nói đúng y như vậy.

**2. Nói để máy nghe, làm ngày 23/1**

- Nhìn câu tiếng Việt, bấm **Nói thử**, nói câu tiếng Anh. Web lật đáp án và tô đỏ từ máy không nghe ra.
- Dùng `SpeechRecognition` hoặc `webkitSpeechRecognition`, đặt `lang` là `en-US`, mỗi lần một câu. Máy không có thì ẩn nút.
- So từ: đổi về chữ thường, bỏ dấu câu, đổi I’m thành I am và 2 thành two, rồi tìm chuỗi từ chung dài nhất. Từ nào trong đáp án không khớp thì tô đỏ, nói thừa thì bỏ qua.
- Máy chỉ gợi ý. Người học vẫn tự bấm Bật ra ngay hoặc Chưa.
- Không bật cùng lúc với ghi âm, vì hai bên có thể tranh micro.
- Máy có thể tự sửa câu cho đúng, nên không bắt được hết lỗi thiếu s hay ed. Lỗi ngữ pháp vẫn để Gemini xem.
- Nói chậm và rõ mà máy nghe sai quá 3 trong 10 câu thì bỏ nút này.

Phần so từ đã viết thử và chạy đúng cả bốn mẫu dưới đây. Dùng luôn làm test cho `core.js`.

| Đáp án | Máy nghe được | Từ tô đỏ |
| --- | --- | --- |
| I’m a web developer. | i am a web developer | Không có |
| She works in a bank. | she work in a bank | works |
| I have worked here for two years. | i have work here 2 years | worked, for |
| I fixed the bug. | um i i fixed the the bug | Không có |

**3. Rảnh tay, làm ngày 24/1**

- Nút nằm đầu danh sách ôn. Phát các câu đến hạn hôm nay, hết thì phát câu của đề đang học.
- Mỗi câu: đọc tiếng Việt, chờ 4 giây để tự nói, đọc tiếng Anh hai lần, rồi sang câu sau.
- Không đổi lịch ôn, vì web không biết người học có nói ra được không.
- Giữ màn hình sáng bằng [Screen Wake Lock](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API). Chuyển sang app khác thì tạm dừng.
- Máy không có giọng đọc tiếng Việt thì ẩn nút.

**4. Hỏi đáp với Gemini Live, chép tay từ 6/1, làm nút ngày 24/1**

- Nút hiện ở ngày 3, chép prompt ở trên và tự thay dòng Topic theo đề.
- Dán prompt vào Gemini, gửi, rồi bấm Live. Nếu Live không theo đoạn chat đó thì nói thẳng: “Ask me simple questions about my weekend, one at a time”.
- Không lưu gì về web, nên không cần dán kết quả.

### Kho ngữ pháp

24 bài xếp từ gốc lên. Mỗi bài có lý thuyết tiếng Việt, 4 câu luyện nói và 10 câu trắc nghiệm có giải thích, tối thiểu 240 câu trắc nghiệm. Câu làm sai tự quay lại ở lần sau.

| Nhóm | Số bài | Gồm |
| --- | --- | --- |
| Gốc câu | 3 | Bốn quy tắc gốc và từ loại. Đại từ I, me, my, mine. Câu hỏi với what, where, when, why, how |
| Danh từ | 3 | There is, số nhiều, a và the. Some, any, much, many. Giới từ chỉ nơi chốn |
| Thì | 8 | Hiện tại đơn (2 bài). Hiện tại tiếp diễn và tương lai. Quá khứ đơn (2 bài). Quá khứ tiếp diễn. Hiện tại hoàn thành. Used to |
| Động từ và cách tả | 5 | Want to và enjoy doing. Can, should, have to. Từ chỉ mức thường xuyên. Too và enough. So sánh |
| Ghép câu | 5 | Because, so, to. Who và that. Câu với if. Câu bị động. Kể lại lời người khác |

- **15 bài đi theo 15 đề nói,** 9 bài còn lại mở lúc nào cũng được. 15 bài đầu đã có ở [phần 3](#phần-3-ngữ-pháp-15-đề) nên đợt build đầu có ngay 15 bài và 60 câu luyện nói. Hiện đủ 24 bài lý thuyết và 399 câu trắc nghiệm, còn 4 bài chưa có câu nào.
- **9 bài kia và câu trắc nghiệm** lấy theo [phần 5](#phần-5-cào-bài). Thẻ nào cào không đủ câu thì bù bằng nút Lấy bài mới.
- **Bài tập mở sẵn mọi lúc,** không phải nói xong mới được làm.
- **Lý thuyết phải có bài gốc để đối chiếu,** không để Gemini tự nghĩ ra bài giảng.

#### Nút Lấy bài mới

Làm hết bài, hoặc yếu phần nào thì bấm nút này. Mỗi lần thêm tối đa 10 câu, mất hai lượt chép dán.

1. **Ra đề:** web chép sẵn prompt đúng phần hay làm sai nhất. Dán vào Gemini rồi dán câu trả lời về web.
2. **Web lọc:** bỏ câu thiếu chỗ trống, thiếu lựa chọn, có hai lựa chọn giống nhau hoặc trùng câu đã có.
3. **AI duyệt:** web chép prompt thứ hai, chỉ có câu hỏi, không có đáp án. Dán vào một đoạn chat Gemini mới để nó giải lại từ đầu.
4. **Web so hai lần:** câu nào cả hai lần ra cùng một đáp án duy nhất mới vào kho. Câu lệch đáp án, hai đáp án đều đúng hoặc nghe không tự nhiên thì bỏ.

Phần lọc và so đã chạy thử với 8 câu mẫu tự soạn: loại đúng 6 câu hỏng, giữ đúng 2 câu tốt. Câu trả lời duyệt trong lần thử là giả lập, chưa phải Gemini thật. Lọt câu sai thì mỗi câu có nút Bỏ câu này.

**Prompt ra đề**

```text
Create grammar practice for a Vietnamese learner (A2 to low B1).
Grammar point: present simple with he/she/it (works, doesn't, does)
Do not reuse these sentences: (web điền các câu đã có)

Reply with exactly 10 lines in this format, with no extra text:
She [...] in a bank. => A work / B works / C working / D to work => B => (one short reason in simple Vietnamese)

Rules:
- Use [...] for the blank. One blank per sentence.
- Exactly one option is correct. The other three must be clearly wrong, not just less natural.
- Every question must test the grammar point above.
- Simple words about work, coding and daily life.
- Spread the correct letters evenly from A to D.
```

**Prompt duyệt**

```text
Answer these grammar questions yourself. Do not explain.
Reply with one line per question: number, then the letter.
If more than one option can be correct, write all those letters.
If no option is correct, write 0.
If the English sounds unnatural, write X.

(web điền 10 câu, không kèm đáp án)
```

#### Cào bài

Bấm nút **Cào cả loạt** ở màn Ngữ pháp, chạy cả loạt từ tải về đến lọc câu rồi xuất file JSON cho web đọc. Nút chỉ hiện khi mở web trên máy tính bằng `npm run dev`, vì trình duyệt không được phép tự tải trang của web khác. Nguồn là VOA Learning English cho bài đọc và lý thuyết, Tatoeba cho câu bài tập, cả hai đều cho phép dùng lại. Không lấy nội dung British Council, vì họ [không cho đăng lại trên web khác](https://www.britishcouncil.org/terms). Chi tiết ở [phần 5](#phần-5-cào-bài).

### Nối với Gemini web

Người học tự bấm gửi, web chỉ làm sẵn mọi thứ để còn vài chạm. Không có gì tự động thao tác trên trang Gemini.

1. Bấm **Gửi Gemini**. Web chép sẵn prompt và mở bảng Chia sẻ kèm file ghi âm.
2. Chọn Gemini, dán prompt, gửi.
3. Chép câu trả lời, quay lại web, bấm **Dán kết quả**. Web tự tách thành câu, lỗi, bài nghe đọc và từ mới.

Trên Android, [app Gemini nhận file âm thanh từ nút Chia sẻ](https://www.androidauthority.com/gemini-android-audio-sharing-luminous-design-apk-teardown-3667449/) và [web chia sẻ được file ghi âm](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share). Trên máy tính, hoặc điện thoại không chia sẻ được file, thì web tải file về và chép sẵn prompt để gắn vào Gemini bằng tay.

**Hết gói Pro vẫn học được:** bản Gemini miễn phí [nhận file âm thanh tới 10 phút](https://support.google.com/gemini/answer/14903178), còn mỗi đoạn nói chỉ 2 phút. Chất lượng so với Pro thì thử ngay trong tuần đầu.

**Prompt dùng chung**

```text
You coach a Vietnamese web developer who is weak at grammar (A2 to low B1) and freezes when speaking.
The recording is in English. I switch to Vietnamese when I am stuck.
Grammar focus: present simple with be and common verbs (I am, I work)

Reply in exactly this format, with no extra text:

TRANSCRIPT
(what I said, word for word, keep the Vietnamese parts and the mistakes)

CAU
(my Vietnamese part) => (one short English sentence I could say)

LOI
(what I said) => (correct version) => (one short reason in very simple Vietnamese)

SO CHO BI
(how many times I switched to Vietnamese)

BAI
(another person talks about the same topic, 80 to 120 words, spoken style, A2 words)

HOI
(question about BAI in Vietnamese) => (short answer in Vietnamese)

TU
(Vietnamese sentence) => (short English sentence) => (the new word and its family, for example: improve, improvement)

Rules:
- At most 8 lines in CAU, most useful first. Simple words, 10 words at most per sentence.
- At most 2 lines in LOI. Choose mistakes with the grammar focus first.
- Exactly 2 lines in HOI.
- Exactly 4 lines in TU. Take common, useful words from BAI, no names.
- BAI is a different person with a different story. Use the grammar focus at least 4 times.
- If you cannot hear a part, write [khong ro]. Do not guess.
- Do not give a score.
```

Dùng chữ thường có dấu `=>` thay cho JSON, vì chép JSON trên điện thoại dễ thiếu ngoặc. Sai định dạng thì vẫn đọc và sửa tay được.

- **Grammar focus:** web tự đổi dòng này theo đề. Khi chưa có web thì chép từ [phần 3](#phần-3-ngữ-pháp-15-đề), dòng “Dán vào prompt”.
- **Bài nghe đọc:** nằm gần cuối câu trả lời, web giấu chữ cho đến khi nghe xong ở ngày 2. Lúc chép đừng đọc trước.
- **Câu lấy từ chỗ bí:** 4 câu đầu của phần CAU ngày 1 thành flashcard, các câu còn lại dùng khi nói lại ngay hôm đó.
- **Prompt ngày 3:** bỏ ba phần BAI, HOI và TU. Ngày này chỉ để đếm chỗ bí và xem lỗi, không thêm flashcard.

### Kiến trúc: không cần server

Web không tự gọi AI và chỉ có một người dùng, nên server, database và trang đăng nhập riêng không còn việc để làm. Bỏ chúng là bỏ luôn nỗi lo Turso, giới hạn Vercel và bảo mật đăng nhập.

| Phần | Chọn | Lý do |
| --- | --- | --- |
| Giao diện | Svelte 5 và Vite, build ra file tĩnh, cài được như app trên điện thoại | Nhiều phần dùng chung giữa các màn, chia component thì gọn hơn |
| Chỗ chạy | Vercel, chỉ file tĩnh | Miễn phí, có HTTPS để ghi âm |
| Dữ liệu | IndexedDB trên máy | Nhanh, mất mạng vẫn học được. Khoảng 1 MB mỗi năm |
| Sao lưu và đổi máy | Nút Lưu bản sao xuất một file để cất vào Drive, nút Mở bản sao đọc lại file đó | Không cần Google Cloud, không cần đăng nhập trong web |
| Ôn câu | Lịch cố định 1, 3, 7, 16, 35 ngày, mỗi ngày nhiều nhất 25 câu | Vài trăm câu thì không cần FSRS |
| Ghi âm | Giữ trên máy bản đầu và bản cuối của mỗi đề | 15 đề chỉ khoảng 15 MB, đủ để nghe mình tiến bộ |

#### Vì sao đổi từ Alpine sang Svelte

Bản đầu dùng Alpine. Ngày 27/12/2026 đã chuyển sang Svelte để chia phần dùng chung thành component. Số đo lúc chọn giữ lại bên dưới để đối chiếu.

Cùng một bản thử 3 màn hình (ôn câu, dán kết quả Gemini, tìm câu) được viết bằng 4 cách rồi đo ngày 25/12/2026. Cả 4 bản đều chạy đúng, và tìm trong 3.500 câu đều mất khoảng 15 ms, nên tốc độ không phải lý do để chọn.

| Cách | Code giao diện phải viết | Trình duyệt tải về | Phải cài để build |
| --- | --- | --- | --- |
| HTML và Alpine (bản đầu) | 2,2 KB | 19,9 KB | Không |
| **Svelte 5 (đang dùng)** | 2,3 KB | 17,9 KB | 36 gói, 50 MB |
| Vue 3 | 2,4 KB | 26,6 KB | 35 gói, 59 MB |
| HTML và JavaScript thuần | 2,9 KB | 2,2 KB | Không |

- **Alpine:** ít code nhất và không phải cài bộ build. `v-for`, `v-model`, `@click` của Vue thành `x-for`, `x-model`, `@click`. Điểm yếu là gõ sai tên biến trong HTML thì chạy lên mới biết.
- **Svelte:** đứng thứ hai. Tải nhẹ hơn Alpine 2 KB nhưng phải nuôi thêm cả bộ build.
- **HTML thuần:** tải nhẹ nhất nhưng phải tự vẽ lại màn hình và tự giữ chữ đang gõ, càng thêm nút càng rối.
- **Astro:** hợp trang nội dung như blog, không đo ở đây. Web này chỗ nào cũng bấm được, nên dùng Astro vẫn phải thêm Alpine hoặc Svelte bên trong.

**File của web:** xem bảng trong [README.md](../README.md). Cách chia code, dữ liệu và các luồng chính nằm ở [ARCHITECTURE.md](../ARCHITECTURE.md).

Phần `core.js` có test, chạy bằng `npm test`. Luật mới nào tính toán được thì đặt ở đó.

**Dễ vấp khi code**

- **Chạy thử trên máy:** `npm run dev`, mở `http://localhost:3000`. Thử trên điện thoại thì đẩy lên Vercel, vì ghi âm cần HTTPS.
- **`sw.js`:** lấy từ mạng trước, mất mạng mới dùng bản đã lưu. Làm ngược lại thì sửa web xong điện thoại vẫn chạy bản cũ.
- **Định dạng ghi âm:** hỏi máy bằng `MediaRecorder.isTypeSupported()`. Có `audio/mp4;codecs=mp4a.40.2` thì dùng, lưu đuôi `.m4a`. Không có thì dùng `audio/webm`, lưu đuôi [`.weba` mới chia sẻ được](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share). Gemini không nhận thì đổi sang WAV ngay trên máy.
- **Nút Gửi Gemini:** chuẩn bị file từ trước, bấm nút là gọi `navigator.share()` ngay. Trình duyệt chỉ cho chia sẻ ngay lúc người dùng bấm.

**Dữ liệu:** các kho và từng trường nằm ở [ARCHITECTURE.md, mục 4](../ARCHITECTURE.md#4-dữ-liệu).

- **File ghi âm, file nghe và PDF của đề** để ở một kho riêng trong IndexedDB. Nhờ vậy lưu hay mở bản sao không đụng tới ghi âm.
- **Bản sao cũ** chưa có đề hay bài nói, viết thì vẫn mở được, các đề đang có trên máy vẫn giữ nguyên.
- **Số chỗ bí:** ngày 1 và ngày 3 lấy số Gemini đếm. Ngày 2 và lúc kiểm lại thì tự bấm nút đếm. Ngày 1 nói hai lần, chỉ tính lần đầu.

**Lưu bản sao**

- Mỗi tuần web nhắc một lần. Bấm **Lưu bản sao** thì mở bảng Chia sẻ, chọn Drive là xong. File để đuôi `.txt` vì `.json` [không nằm trong danh sách file thường chia sẻ được](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share).
- **Mở bản sao** ghép từng mục theo lần sửa mới nhất, nên lỡ mở file cũ cũng không mất bài mới.
- Web xin trình duyệt [giữ dữ liệu lâu dài](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) để không bị tự xoá khi máy đầy. Trình duyệt có thể từ chối, nên vẫn cần bản sao hằng tuần.
- Đổi máy thì mở web trên máy mới rồi bấm **Mở bản sao**. File này không kèm ghi âm, file nghe và PDF của đề.

**Khi nào mới làm đồng bộ tự động:** sau 28/3, nếu gần như ngày nào cũng phải đổi qua lại hai máy. Làm sớm thì phải tạo dự án Google Cloud, đăng nhập lại thường xuyên và xét điều khoản của Drive API, quá nặng cho một người dùng.

### Lộ trình và 3 cửa quyết định

Mỗi cửa có một con số. Không đạt thì đổi hướng, không làm tiếp theo quán tính.

Từ 4/1 web tự hiện buổi của từng ngày. Bảng đầy đủ kèm link nằm ở [phần 2](#phần-2-lịch-hằng-ngày).

| Chặng | Khi nào | Làm gì | Cửa ở cuối chặng |
| --- | --- | --- | --- |
| Thử Gemini | 26/12 đến 1/1 | 5 đoạn ghi âm | Cửa 1: 4 trên 5 đoạn dùng được. Không qua thì tự gõ chỗ bí |
| Build web | Trước 4/1 | Màn Luyện đề, thống kê, nút Cào đề. Làm đề ETS đầu vào ngày 3/1 | Không có cửa |
| Học thử 14 ngày | 4/1 đến 17/1 | 3 đề đầu tiên | Cửa 2: học 8 trên 14 ngày. Không qua thì ngừng code |
| Học đủ 15 đề | 18/1 đến 28/3 | 12 đề còn lại, đề giữa chặng 28/2, đề cuối 27/3 | Cửa 3: nghe đọc, nói, ngữ pháp. Không qua thì lặp lại phần yếu |

#### Thử Gemini (26/12 đến 1/1)

- [ ] Làm bài kiểm tra 20 câu ở [phần 4](#phần-4-kiểm-tra-20-câu) trước khi học gì, ghi số câu đúng làm mốc.
- [ ] Đọc bốn quy tắc gốc ở [phần 3](#phần-3-ngữ-pháp-15-đề), rồi thu 5 đoạn bằng app ghi âm của điện thoại, cho đề 1, 2, 5, 7 và 14, mỗi đoạn 1 đến 2 phút. Đọc thẻ ngữ pháp của đề trước khi nói, bí thì chen tiếng Việt.
- [ ] Gửi vào Gemini web Pro kèm prompt ở trên, nhớ đổi dòng Grammar focus. Gửi thêm 1 đoạn bằng tài khoản miễn phí để so.
- [ ] Chấm từng đoạn theo 2 câu hỏi tự trả lời được: Gemini có chép đúng chỗ tiếng Việt không, và câu gợi ý có đúng ý định nói không.

**Cửa 1:** 4 trong 5 đoạn đạt cả hai câu. Không qua thì bỏ phần nghe file: tự gõ chỗ bí bằng tiếng Việt, Gemini chỉ viết câu. Web khi đó thay nút Gửi Gemini bằng một ô gõ chữ, phần còn lại giữ nguyên.

#### Build web (trước 4/1)

- [x] Màn Hôm nay, 15 đề, ngữ pháp, câu đã lưu, ghi âm, gửi Gemini, sao lưu, tour hướng dẫn.
- [x] Màn Thống kê và nút cào câu ngữ pháp.
- [x] Màn Luyện đề: thêm đề ETS, cào đề, bấm giờ, chấm điểm, làm lại. Màn Hôm nay có bốn thẻ Nghe, Đọc, Nói, Viết.
- [x] Chọn phần và giới hạn giờ, thi thử cả đề, đặt cờ, tô chữ, ghi chú, lưu từ, làm lại câu sai, chép chính tả.
- [x] Bài nói và viết theo dạng TOEIC, 3 bộ mỗi loại, Gemini chấm điểm.
- [ ] Thêm đề ETS vào web. CN 3/1 làm đề đầu vào 200 câu.
- [ ] Học thử một ngày đủ bốn việc trên điện thoại.

#### Học thử 14 ngày (4/1 đến 17/1)

- [ ] Luyện 3 đề đầu tiên theo vòng 3 ngày.
- [ ] Chỉ sửa lỗi, không thêm tính năng. Ghi lại bước nào phiền nhất.

**Cửa 2:** học ít nhất 8 trong 14 ngày, và ít nhất 2 đề có số chỗ bí giảm từ ngày 1 đến ngày 3. Không đủ ngày thì ngừng code hẳn, hẹn lịch cố định 2 buổi mỗi tuần với bạn học hoặc đồng nghiệp. Đủ ngày mà chỗ bí không giảm thì sửa cách học, không sửa web. Part nào đúng dưới một nửa thì tuần sau dành ngày rảnh cho Part đó. Nếu bật ra dưới 8 trong 12 câu ngữ pháp của 3 đề đầu thì dừng đề mới một tuần để ôn lại 3 thẻ đó.

#### Học đủ 15 đề (đến 28/3)

Từ 4/1 đến 28/3 có 12 tuần, mỗi tuần học 5 ngày là 60 ngày. 15 đề dùng 45 ngày. 15 ngày còn lại là dự phòng để nghỉ Tết, bù ngày bận và học lại đề chưa đạt.

- [ ] Chủ Nhật 24/1 sửa bước phiền nhất đã ghi trong 14 ngày đầu. Sau đó khoá tính năng đến 28/3, chỉ thêm câu đã duyệt.
- [ ] Mỗi tuần 30 phút: một trang docs tiếng Anh và một video người thật nói.
- [ ] Thứ Bảy làm bù phần đề chưa kịp trong tuần. CN 28/2 làm trọn một đề ETS.
- [ ] Ngày rảnh thêm một phần ở màn Luyện đề, chọn Part đang sai nhiều nhất trong Thống kê.
- [ ] Từ 1/3, 2 tuần một lần nói 30 phút với bạn học hoặc đồng nghiệp, dùng chính các đề đã luyện.

**Cửa 3:** ngày 27 và 28/3 xem ba phần.

- **Nói:** chọn ngẫu nhiên 5 đề, không ôn trước, mỗi đề nói đủ 2 phút. Đạt khi 4 đề chỉ còn 0 hoặc 1 chỗ bí.
- **Nghe và đọc:** làm đề ETS cuối 200 câu ngày 27/3, đạt khi mỗi phần đúng nhiều hơn đề đầu vào ít nhất 10 điểm phần trăm.
- **Ngữ pháp:** làm lại bài kiểm tra 20 câu, đạt khi đúng từ 16 câu và nhiều hơn lần đầu.

Phần nào chưa đạt thì lặp lại đúng phần đó trong tháng 4. Đạt cả ba mới thêm hỏi đáp phỏng vấn và phần viết.

### 15 đề nói và điểm ngữ pháp

Đề xếp theo ngữ pháp từ dễ đến khó. Học lần lượt từ 1 đến 15, web tự đưa đề của hôm nay nên không phải chọn.

| Số | Đề | Ngữ pháp |
| --- | --- | --- |
| 1 | Giới thiệu bản thân | To be và hiện tại đơn |
| 2 | Công việc và một ngày làm việc | He/she thêm s, phủ định, câu hỏi |
| 3 | Nơi đang sống hoặc quê mình | There is, số nhiều, a và the |
| 4 | Cuối tuần thường làm gì | Want to, enjoy + ing |
| 5 | Lần thắng giải hackathon năm 2023 | Quá khứ đơn |
| 6 | Một chuyến đi đáng nhớ | Quá khứ phủ định, câu hỏi, in on at |
| 7 | Một bug khó đã sửa | Quá khứ tiếp diễn |
| 8 | Báo tiến độ và chỗ đang kẹt | Hiện tại tiếp diễn, will, going to |
| 9 | Điểm mạnh, điểm yếu | Can, should, have to, good at |
| 10 | Vì sao chọn nghề lập trình web | Because, so, to |
| 11 | Một dự án tự làm | Hiện tại hoàn thành |
| 12 | Dùng AI khi code | So sánh |
| 13 | Một bộ phim, game hoặc cuốn sách | Who và that |
| 14 | Giải thích Vue cho người mới | Câu với if |
| 15 | Một request đi từ trình duyệt tới database | Câu bị động |

**Đề dự phòng:** một lần trễ hạn hoặc hiểu sai yêu cầu, muốn làm gì trong 2 năm tới, vì sao chọn công nghệ này mà không chọn cái kia, góp ý code cho đồng nghiệp, một món ăn và cách nấu. Đề nào không có chuyện để kể thì thay bằng đề dự phòng đầu tiên, vẫn giữ điểm ngữ pháp của số đó.

### Chỗ plan này có thể sai

| Giả định | Nếu sai thì sao | Cách biết sớm |
| --- | --- | --- |
| Có web thì sẽ nói đều hơn | Ngừng code, chuyển sang hẹn lịch nói với người | Cửa 2 |
| Gemini nghe được giọng Việt nói xen Anh và Việt | Tự gõ chỗ bí, Gemini chỉ viết câu và bài nghe đọc | Cửa 1 |
| Học ngữ pháp theo đề thì lấy lại được gốc | Dừng đề mới một tuần, ôn lại các thẻ đã học | Bật ra dưới 8 trong 12 câu của 3 đề đầu |
| Mỗi ngày ôn 25 câu là vừa sức | Giảm còn 8 câu mới mỗi đề | Hơn 100 câu quá hạn chưa ôn |
| Chen tiếng Việt không thành thói quen ỷ lại | Ngày 3 cấm chen tiếng Việt, bí thì diễn đạt vòng | Số chỗ bí ngày 3 không giảm so với ngày 1 |
| Câu và bài Gemini viết đúng và vừa trình độ | Bảo Gemini viết ngắn và dễ hơn. Câu nào lạ thì hỏi người khác hoặc bỏ | Nhìn câu mà không dám nói ra |
| Nghe giọng máy giúp nghe được người thật | Tăng video, giảm bài trong web | Hiểu bài trong web mà xem video thì không theo kịp |
| Mỗi ngày một phần nghe và một phần đọc là vừa sức | Mỗi ngày làm một trong hai, một đề kéo dài 8 ngày | Hai tuần đầu có trên 5 ngày bỏ phần đọc |
| Nói một mình giúp ích khi phỏng vấn | Tăng buổi nói với người thật | Buổi đầu tiên trong tháng 3 |
| Tự lưu bản sao mỗi tuần là đủ | Làm đồng bộ Drive tự động | Quên lưu quá 2 tuần, hoặc ngày nào cũng phải đổi máy |
| Vài chạm để gửi Gemini là chấp nhận được | Gõ chỗ bí thay vì gửi file | Ghi chú bước phiền nhất trong 14 ngày học thử |

### Không làm

- **Extension điều khiển Gemini web:** rủi ro khoá tài khoản lớn hơn vài chạm tiết kiệm được.
- **Cào trên bản Vercel:** cào cần một chương trình chạy trên máy tính. Bản trên Vercel và điện thoại chỉ đọc file kết quả.
- **Đăng đề ETS lên mạng hoặc cào sách ETS đăng lậu:** đề có bản quyền, chỉ dùng file bạn có và để trên máy.
- **Học hết ngữ pháp một lượt rồi mới nói:** dễ nản và học xong không nói được. Mỗi đề một điểm, dùng ngay.
- **Quy điểm ra thang 990:** cách quy đổi thay đổi theo từng đề, số tự tính dễ gây hiểu nhầm.
- **Điểm kinh nghiệm, cấp độ, nhân vật ảo, nhiệm vụ hằng ngày:** dễ thành cày điểm thay vì học.
- **Bình luận, hỏi đáp với giáo viên:** cần server và nhiều người dùng.
- **Server, database, đăng nhập, đồng bộ tự động:** một người dùng thì chưa cần.

### Đã quyết sẵn

- **Tài khoản Gemini:** dùng Gmail cá nhân. Có Pro thì dùng Pro, hết Pro thì dùng bản miễn phí, web chạy như nhau. Không dùng tài khoản công ty.
- **Điện thoại:** web tự kiểm tra máy có chia sẻ được file không. Không được thì nút Gửi Gemini tải file về và chép sẵn prompt, nên máy nào cũng có đường đi.
- **Dữ liệu trên iPhone:** Safari có thể xoá dữ liệu nếu 7 ngày không mở web. Bản sao hằng tuần lo việc này, nhớ lưu thêm một bản trước khi nghỉ Tết.
- **Giọng đọc tiếng Anh:** dùng giọng có sẵn trong trình duyệt, miễn phí, đọc từng câu để dễ dừng và nghe lại.
- **Chỗ để code:** repo `EnglishGym`. App Nuxt cũ nằm trong lịch sử git.
- **Nhắc học:** lịch nằm trong web, mở ra là thấy buổi của hôm nay. Chuông nhắc thì đặt hai báo thức lặp trên điện thoại, 21 giờ ngày thường và 9 giờ sáng cuối tuần. Web không tự gửi thông báo, vì muốn gửi lúc web đang đóng thì phải có server.

## Phần 2: Lịch hằng ngày

Từ 4/1 web tự hiện buổi của hôm nay theo lịch này. Ngày trong bảng là dự kiến, lỡ buổi thì web tự dời. Ngày thường học lúc 21 giờ, cuối tuần từ 9/1 học lúc 9 giờ sáng. Bảng dưới là phần nói. Mỗi ngày còn có một phần nghe và một phần đọc của đề ETS, web tự đưa ra phần kế tiếp. Lịch này thay cho ba tháng đầu của [lộ trình 12 tháng](https://claude.ai/artifact/7aMjWLdPKQBUkW8qrL72gT).

### Một buổi gồm gì

| Ngày trong vòng | Phần nói | Rảnh thì thêm |
| --- | --- | --- |
| Ngày 1 | Ôn flashcard 3 phút, đọc thẻ ngữ pháp 3 phút, nói 1 đến 2 phút, gửi Gemini và đọc câu sửa 6 phút | Nói lại 2 phút, bài tập ngữ pháp 15 phút, nghe VOA 20 phút |
| Ngày 2 | Ôn flashcard 3 phút, nghe bài mẫu và trả lời câu hỏi 3 phút, đọc bài mẫu và từ mới 4 phút, nói lại 2 phút, kiểm lại đề cũ 2 phút | Nghe VOA 20 phút |
| Ngày 3 | Nghe và nói theo 3 phút, nói 2 phút, gửi Gemini và ghi số chỗ bí 6 phút | Đọc bài VOA 15 phút, nghe VOA 20 phút, Gemini Live 5 đến 10 phút |

- **Nghe VOA:** xem video một lượt không nhìn chữ, nghe lại kèm lời thoại, rồi nói theo 5 câu. “Bài 1.16” là Level 1 bài 16.
- **Gemini Live:** dùng prompt ở mục “Học được gì từ các app khác”, [phần 1](#phần-1-kế-hoạch).
- **Bài tập trong kho:** làm ở màn Ngữ pháp. Bài nào chưa có câu thì dùng link bài tập ngữ pháp ở ngày 1 của chính đề đó.
- **Ngày quá bận:** làm một trong bốn việc là đủ giữ nhịp.
- **Lỡ buổi:** không học dồn. Hôm sau web đưa lại đúng buổi bị lỡ, rồi bù vào ngày dự phòng hoặc cuối tuần.

### Tuần thử Gemini (26/12 đến 3/1)

Còn bận đồ án nên mỗi ngày chỉ khoảng 20 phút.

| Ngày | Việc |
| --- | --- |
| T7 26/12 | Làm bài kiểm tra 20 câu, ghi số câu đúng. Đọc bốn quy tắc gốc |
| CN 27/12 | Đọc thẻ 1, thu đề 1, gửi Gemini |
| T2 28/12 | Đọc thẻ 2, thu đề 2, gửi Gemini |
| T3 29/12 | Đọc thẻ 5, thu đề 5, gửi Gemini |
| T4 30/12 | Đọc thẻ 7, thu đề 7, gửi Gemini |
| T5 31/12 | Đọc thẻ 14, thu đề 14, gửi Gemini |
| T6 1/1 | Cửa 1: chấm 5 đoạn. Tạo Google Sheet chép câu, phòng khi web trễ |
| T7 2/1 | Học thử một buổi trên điện thoại |
| CN 3/1 | Đề ETS đầu vào 200 câu, 2 giờ |

### Tuần 1 (4/1 đến 10/1)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 4/1 | Đề 1 Giới thiệu bản thân, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be), [Nghe bài 1.16](https://learningenglish.voanews.com/a/3355849.html) |
| T3 5/1 | Đề 1, ngày 2 | Bài tập trong kho, [Nghe bài 1.17](https://learningenglish.voanews.com/a/3355785.html) |
| T4 6/1 | Đề 1, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3123576.html), [Nghe bài 1.18](https://learningenglish.voanews.com/a/3357748.html), Gemini Live |
| T5 7/1 | Đề 2 Công việc và một ngày làm việc, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple), [Nghe bài 1.19](https://learningenglish.voanews.com/a/3357760.html) |
| T6 8/1 | Đề 2, ngày 2 | Bài tập trong kho, [Nghe bài 1.20](https://learningenglish.voanews.com/a/3384429.html) |
| T7 9/1 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Từ loại](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/adverbials-manner), docs và video 30 phút |
| CN 10/1 | Duyệt thêm câu, rồi nghỉ |  |

### Tuần 2 (11/1 đến 17/1)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 11/1 | Đề 2, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/4565799.html), [Nghe bài 1.21](https://learningenglish.voanews.com/a/3406732.html), Gemini Live |
| T3 12/1 | Đề 3 Nơi đang sống, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are), [Nghe bài 1.22](https://learningenglish.voanews.com/a/3397314.html) |
| T4 13/1 | Đề 3, ngày 2 | Bài tập trong kho, [Nghe bài 1.23](https://learningenglish.voanews.com/a/3413753.html) |
| T5 14/1 | Đề 3, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3193621.html), [Nghe bài 1.24](https://learningenglish.voanews.com/a/3439164.html), Gemini Live |
| T6 15/1 | Dự phòng: bù ngày lỡ hoặc nói lại đề yếu nhất trong đề 1 đến 3 |  |
| T7 16/1 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Đại từ](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/personal-pronouns-possessives), docs và video 30 phút |
| CN 17/1 | Cửa 2: đếm số ngày đã nói và số chỗ bí |  |

### Tuần 3 (18/1 đến 24/1)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 18/1 | Đề 4 Cuối tuần làm gì, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive), [Nghe bài 1.25](https://learningenglish.voanews.com/a/3431138.html) |
| T3 19/1 | Đề 4, ngày 2 | Bài tập trong kho, [Nghe bài 1.26](https://learningenglish.voanews.com/a/3457248.html) |
| T4 20/1 | Đề 4, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/2722827.html), [Nghe bài 1.27](https://learningenglish.voanews.com/a/3457316.html), Gemini Live |
| T5 21/1 | Đề 5 Giải hackathon, ngày 1 | [Bài tập ngữ pháp](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-irregular-verbs), [Nghe bài 1.28](https://learningenglish.voanews.com/a/3487865.html) |
| T6 22/1 | Đề 5, ngày 2. Kiểm lại đề 1 | Bài tập trong kho, [Nghe bài 1.29](https://learningenglish.voanews.com/a/3509519.html) |
| T7 23/1 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao |  |
| CN 24/1 | Ngày code: sửa bước phiền nhất |  |

### Tuần 4 (25/1 đến 31/1)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 25/1 | Đề 5, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/2752310.html), [Nghe bài 1.30](https://learningenglish.voanews.com/a/3522798.html), Gemini Live |
| T3 26/1 | Đề 6 Chuyến đi đáng nhớ, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on), [Nghe bài 1.31](https://learningenglish.voanews.com/a/3535235.html) |
| T4 27/1 | Đề 6, ngày 2. Kiểm lại đề 2 | Bài tập trong kho, [Nghe bài 1.32](https://learningenglish.voanews.com/a/3547306.html) |
| T5 28/1 | Đề 6, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3073690.html), [Nghe bài 1.33](https://learningenglish.voanews.com/a/3555047.html), Gemini Live |
| T6 29/1 | Dự phòng: bù ngày lỡ hoặc học lại đề chưa đạt |  |
| T7 30/1 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Câu hỏi what, where, when](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/question-words), docs và video 30 phút |
| CN 31/1 | Duyệt thêm câu, rồi nghỉ |  |

### Tuần 5 (1/2 đến 7/2)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 1/2 | Đề 7 Bug khó đã sửa, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple), [Nghe bài 1.34](https://learningenglish.voanews.com/a/3566043.html) |
| T3 2/2 | Đề 7, ngày 2. Kiểm lại đề 3 | Bài tập trong kho, [Nghe bài 1.35](https://learningenglish.voanews.com/a/3571922.html) |
| T4 3/2 | Đề 7, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3628468.html), [Nghe bài 1.36](https://learningenglish.voanews.com/a/3568962.html), Gemini Live |
| T5 4/2 đến CN 7/2 | Nghỉ Tết. Rảnh thì ôn flashcard 5 phút |  |

### Tuần 6 (8/2 đến 14/2)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 8/2 đến T6 12/2 | Nghỉ Tết. Rảnh thì ôn flashcard 5 phút |  |
| T7 13/2 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Giới từ nơi chốn](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/prepositions-place), docs và video 30 phút |
| CN 14/2 | Nghỉ, hoặc bù một buổi lỡ |  |

### Tuần 7 (15/2 đến 21/2)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 15/2 | Đề 8 Báo tiến độ, ngày 1 | [Bài tập ngữ pháp](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-continuous), [Nghe bài 1.37](https://learningenglish.voanews.com/a/3574029.html) |
| T3 16/2 | Đề 8, ngày 2. Kiểm lại đề 4 | Bài tập trong kho, [Nghe bài 1.38](https://learningenglish.voanews.com/a/3591967.html) |
| T4 17/2 | Đề 8, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/2935173.html), [Nghe bài 1.39](https://learningenglish.voanews.com/a/3598920.html), Gemini Live |
| T5 18/2 | Đề 9 Điểm mạnh, điểm yếu, ngày 1 | [Bài tập ngữ pháp](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/have-must-should-obligation-advice), [Nghe bài 1.40](https://learningenglish.voanews.com/a/3630341.html) |
| T6 19/2 | Đề 9, ngày 2. Kiểm lại đề 5 | Bài tập trong kho, [Nghe bài 1.41](https://learningenglish.voanews.com/a/3635015.html) |
| T7 20/2 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Some, any, much, many](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable), docs và video 30 phút |
| CN 21/2 | Nghỉ, hoặc bù một buổi lỡ |  |

### Tuần 8 (22/2 đến 28/2)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 22/2 | Đề 9, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3355517.html), [Nghe bài 1.42](https://learningenglish.voanews.com/a/3647264.html), Gemini Live |
| T3 23/2 | Đề 10 Vì sao chọn nghề web, ngày 1 | [Bài tập ngữ pháp](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/conjunctions-or-so-because-although), [Nghe bài 1.43](https://learningenglish.voanews.com/a/3666458.html) |
| T4 24/2 | Đề 10, ngày 2. Kiểm lại đề 6 | Bài tập trong kho, [Nghe bài 1.44](https://learningenglish.voanews.com/a/3688552.html) |
| T5 25/2 | Đề 10, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3836668.html), [Nghe bài 1.45](https://learningenglish.voanews.com/a/3710209.html), Gemini Live |
| T6 26/2 | Dự phòng: bù ngày lỡ hoặc học lại đề chưa đạt |  |
| T7 27/2 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Từ chỉ mức thường xuyên](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency), docs và video 30 phút |
| CN 28/2 | Đề ETS giữa chặng 200 câu, 2 giờ |  |

### Tuần 9 (1/3 đến 7/3)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 1/3 | Đề 11 Dự án tự làm, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect), [Nghe bài 1.46](https://learningenglish.voanews.com/a/3723588.html) |
| T3 2/3 | Đề 11, ngày 2. Kiểm lại đề 7 | Bài tập trong kho, [Nghe bài 1.47](https://learningenglish.voanews.com/a/3737352.html) |
| T4 3/3 | Đề 11, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/5752780.html), [Nghe bài 1.48](https://learningenglish.voanews.com/a/3753664.html), Gemini Live |
| T5 4/3 | Đề 12 Dùng AI khi code, ngày 1 | [Bài tập ngữ pháp](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/comparative-superlative-adjectives), [Nghe bài 1.49](https://learningenglish.voanews.com/a/3763537.html) |
| T6 5/3 | Đề 12, ngày 2. Kiểm lại đề 8 | Bài tập trong kho, [Nghe bài 1.50](https://learningenglish.voanews.com/a/3771173.html) |
| T7 6/3 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Used to](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to), docs và video 30 phút |
| CN 7/3 | Nói 30 phút với bạn học hoặc đồng nghiệp |  |

### Tuần 10 (8/3 đến 14/3)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 8/3 | Đề 12, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/2989386.html), [Nghe bài 1.51](https://learningenglish.voanews.com/a/3773577.html), Gemini Live |
| T3 9/3 | Đề 13 Phim, game hoặc sách, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses), [Nghe bài 1.52](https://learningenglish.voanews.com/a/3805454.html) |
| T4 10/3 | Đề 13, ngày 2. Kiểm lại đề 9 | Bài tập trong kho, [Nghe bài 2.1](https://learningenglish.voanews.com/a/3960391.html) |
| T5 11/3 | Đề 13, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/2793920.html), [Nghe bài 2.2](https://learningenglish.voanews.com/a/3960471.html), Gemini Live |
| T6 12/3 | Dự phòng: bù ngày lỡ hoặc học lại đề chưa đạt |  |
| T7 13/3 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Too và enough](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/using-enough), docs và video 30 phút |
| CN 14/3 | Nghỉ, hoặc bù một buổi lỡ |  |

### Tuần 11 (15/3 đến 21/3)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 15/3 | Đề 14 Giải thích Vue, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second), [Nghe bài 2.3](https://learningenglish.voanews.com/a/4027340.html) |
| T3 16/3 | Đề 14, ngày 2. Kiểm lại đề 10 | Bài tập trong kho, [Nghe bài 2.4](https://learningenglish.voanews.com/a/4034187.html) |
| T4 17/3 | Đề 14, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3173342.html), [Nghe bài 2.5](https://learningenglish.voanews.com/a/4035571.html), Gemini Live |
| T5 18/3 | Đề 15 Một request trong Laravel, ngày 1 | [Bài tập ngữ pháp](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives), [Nghe bài 2.6](https://learningenglish.voanews.com/a/4064553.html) |
| T6 19/3 | Đề 15, ngày 2. Kiểm lại đề 11 | Bài tập trong kho, [Nghe bài 2.7](https://learningenglish.voanews.com/a/4064769.html) |
| T7 20/3 | Làm bù phần đề còn lại, ôn flashcard, lưu bản sao | [Ngữ pháp thêm: Kể lại lời người khác](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements), docs và video 30 phút |
| CN 21/3 | Nói 30 phút với bạn học hoặc đồng nghiệp |  |

### Tuần 12 (22/3 đến 28/3)

| Ngày | 20 phút chính | Rảnh thì thêm |
| --- | --- | --- |
| T2 22/3 | Đề 15, ngày 3 | [Đọc VOA](https://learningenglish.voanews.com/a/3247545.html), [Nghe bài 2.8](https://learningenglish.voanews.com/a/4073994.html), Gemini Live |
| T3 23/3 | Kiểm lại đề 12, học lại đề chưa đạt |  |
| T4 24/3 | Học lại đề chưa đạt |  |
| T5 25/3 | Kiểm lại đề 13, học lại đề chưa đạt |  |
| T6 26/3 | Chỉ ôn flashcard |  |
| T7 27/3 | Đề ETS cuối 200 câu, 2 giờ |  |
| CN 28/3 | Cửa 3: nói 5 đề ngẫu nhiên, làm lại bài kiểm tra 20 câu |  |

## Phần 3: Ngữ pháp 15 đề

Mỗi đề một điểm ngữ pháp, xếp từ dễ đến khó. Ngày 1 đọc phần giải thích trước khi nói. Ngày 2 che cột tiếng Anh, nhìn tiếng Việt và nói to từng câu.

### Bốn quy tắc gốc

Đọc phần này trước, trong tuần thử Gemini.

1. **Câu nào cũng phải có chủ ngữ và động từ.** Tiếng Việt nói “Hôm nay mệt” được, tiếng Anh phải là “I am tired today”.
2. **Mỗi vế câu chỉ có một động từ được chia.** “I am work” sai vì có cả “am” lẫn “work”. Đúng là “I work” hoặc “I am working”.
3. **Động từ cho biết thời gian.** Tiếng Việt thêm “đã, đang, sẽ”, tiếng Anh đổi dạng động từ hoặc thêm từ đứng trước nó: worked, am working, will work.
4. **Mỗi chỗ trong câu cần đúng loại từ.** Sau a, the, my, your là danh từ, có thể thêm tính từ đứng trước danh từ đó. Tả cách làm một việc thì dùng trạng từ. “I need your explain” phải là “I need your explanation”. “He works careful” phải là “He works carefully”.

| Loại từ | Đuôi hay gặp | Ví dụ |
| --- | --- | --- |
| Danh từ (người, vật, việc) | tion, ment, ness, er | solution, improvement, developer |
| Động từ (hành động) | Thường là từ gốc của cả họ | solve, improve, develop |
| Tính từ (tả danh từ) | ful, ive, able, al | useful, effective, technical |
| Trạng từ (tả hành động) | ly | quickly, clearly, carefully |

TOEIC Part 5 hay cho bốn từ cùng họ rồi hỏi chỗ trống cần từ nào. Nhìn từ đứng trước và đứng sau chỗ trống là chọn được, nhiều câu không cần hiểu hết nghĩa.

### 1. Giới thiệu bản thân: to be và hiện tại đơn

- **Công thức:** I am, you are, he is + nghề hoặc tính chất. I work, I live, I study + phần còn lại.
- **Dùng khi:** nói điều đang đúng về mình.
- **Hay sai:** “I am work at a company” phải là “I work at a company”. “I am developer” phải là “I am a developer”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi là lập trình viên web. | I am a web developer. |
| Tôi làm việc ở một công ty Nhật. | I work at a Japanese company. |
| Tôi thích làm web. | I like making websites. |
| Tiếng Anh của tôi chưa tốt lắm, nhưng ngày nào tôi cũng học. | My English is not very good, but I study every day. |

**Dán vào prompt:** `present simple with be and common verbs (I am, I work)`

**Luyện thêm:** [Present simple: to be](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be)

### 2. Công việc và một ngày làm việc: he/she, phủ định, câu hỏi

- **Công thức:** he, she, it + động từ thêm s, vài từ thêm es như goes, riêng have đổi thành has. Phủ định là I don’t work, he doesn’t work. Câu hỏi là Do you work? Does he work?
- **Dùng khi:** nói việc lặp lại. Hay đi với always, usually, sometimes.
- **Hay sai:** “My boss like it” phải là “My boss likes it”. “He doesn’t likes” phải là “He doesn’t like”, vì đã có does thì động từ không thêm s nữa.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi thường bắt đầu làm lúc 8 giờ. | I usually start work at eight. |
| Sếp tôi kiểm tra code mỗi ngày. | My boss checks the code every day. |
| Tôi không làm việc vào Chủ Nhật. | I don’t work on Sundays. |
| Bạn dùng công cụ nào mỗi ngày? | What tools do you use every day? |

**Dán vào prompt:** `present simple with he/she/it, negatives and questions (works, don't, does)`

**Luyện thêm:** [Present simple](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple)

### 3. Nơi đang sống hoặc quê mình: there is, số nhiều, a và the

- **Công thức:** there is + một thứ, there are + nhiều thứ. Nói về một thứ đếm được thì phải có a, an, the, my hoặc this đứng trước. Nói về nhiều thứ thì thêm s.
- **Dùng khi:** kể ở một nơi có gì. Nhắc lần đầu dùng a, nhắc lại dùng the.
- **Hay sai:** “Have a market near my house” phải là “There is a market near my house”. “Many shop” phải là “many shops”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Gần nhà tôi có một cái chợ. | There is a market near my house. |
| Trên đường này có nhiều quán cà phê. | There are many coffee shops on this street. |
| Chợ mở cửa lúc 5 giờ sáng. | The market opens at five in the morning. |
| Ở đây không có nhiều cây. | There aren’t many trees here. |

**Dán vào prompt:** `there is / there are, plural nouns, a / the`

**Luyện thêm:** [There is và there are](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are), [a, an, the](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the)

### 4. Cuối tuần thường làm gì: hai động từ đi liền nhau

- **Công thức:** want, need, plan + to + động từ. Enjoy, finish + động từ thêm ing. Like dùng được cả hai kiểu.
- **Dùng khi:** nói sở thích, dự định, việc cần làm.
- **Hay sai:** “I want learn English” phải là “I want to learn English”. “I enjoy to play games” phải là “I enjoy playing games”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi muốn ngủ thêm vào thứ Bảy. | I want to sleep more on Saturday. |
| Tôi thích chơi game với bạn. | I enjoy playing games with my friends. |
| Tôi cần dọn phòng. | I need to clean my room. |
| Tôi thường học xong trước bữa tối. | I usually finish studying before dinner. |

**Dán vào prompt:** `verb + to do and verb + doing (want to, need to, enjoy doing)`

**Luyện thêm:** [Verb + ing hoặc to](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive)

### 5. Lần thắng giải hackathon: quá khứ đơn

- **Công thức:** động từ thêm ed như joined, worked, hoặc đổi hẳn dạng như won, made. Be đổi thành was hoặc were.
- **Dùng khi:** việc đã xong, thường có mốc như in 2023, yesterday, last week.
- **Hay sai:** “In 2023 we win” phải là “In 2023 we won”. “I was joined” phải là “I joined”.
- **15 động từ đổi dạng cần nhớ trước:** be was/were, have had, do did, go went, get got, make made, take took, see saw, come came, know knew, think thought, say said, find found, write wrote, win won.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Năm 2023 đội tôi tham gia một cuộc hackathon. | In 2023, my team joined a hackathon. |
| Chúng tôi làm một landing page. | We made a landing page. |
| Chúng tôi được giải nhì. | We won second prize. |
| Tôi rất vui và hơi bất ngờ. | I was very happy and a little surprised. |

**Dán vào prompt:** `past simple, regular and irregular verbs (joined, made, won, was)`

**Luyện thêm:** [Động từ thêm ed](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-regular-verbs), [động từ đổi dạng](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-irregular-verbs)

### 6. Một chuyến đi đáng nhớ: quá khứ phủ định, câu hỏi, in on at

- **Công thức:** I didn’t + động từ gốc. Did you + động từ gốc? In đi với tháng và năm, on đi với ngày, at đi với giờ.
- **Dùng khi:** kể chuyện không xảy ra hoặc hỏi lại chuyện đã qua.
- **Hay sai:** “I didn’t went” phải là “I didn’t go”, vì did đã báo quá khứ rồi. “In Monday” phải là “on Monday”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Chúng tôi đi vào tháng 4. | We went in April. |
| Chúng tôi không đặt phòng trước. | We didn’t book a room in advance. |
| Chúng tôi đến nơi lúc 6 giờ sáng. | We arrived at six in the morning. |
| Bạn có chụp nhiều ảnh không? | Did you take many photos? |

**Dán vào prompt:** `past simple negatives and questions, in / on / at for time (didn't go, did you)`

**Luyện thêm:** [In, on, at chỉ thời gian](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on)

### 7. Một bug khó đã sửa: đang làm thì chuyện khác xảy ra

- **Công thức:** was hoặc were + động từ thêm ing cho việc đang diễn ra. Việc chen vào dùng quá khứ đơn. Nối bằng when hoặc while.
- **Dùng khi:** kể lúc đang làm gì thì gặp lỗi.
- **Hay sai:** “I was fix it” phải là “I was fixing it”. “While I test” phải là “While I was testing”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi đang test thì trang bị sập. | I was testing when the page crashed. |
| Trong lúc đọc log, tôi thấy một request lạ. | While I was reading the logs, I saw a strange request. |
| Hai tab đang chạy cùng lúc. | Two tabs were running at the same time. |
| Tôi sửa một dòng và lỗi biến mất. | I changed one line and the error disappeared. |

**Dán vào prompt:** `past continuous with past simple (was testing when it crashed)`

**Luyện thêm:** [Past continuous và past simple](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple)

### 8. Báo tiến độ và chỗ đang kẹt: đang làm và sẽ làm

- **Công thức:** am, is, are + động từ thêm ing cho việc đang làm. Will + động từ gốc cho lời hứa hoặc việc vừa quyết. Be going to + động từ gốc cho việc đã định sẵn.
- **Dùng khi:** họp hằng ngày, nhắn tin cho trưởng nhóm.
- **Hay sai:** “I doing the login page” phải là “I am doing the login page”. “I will to finish” phải là “I will finish”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi đang làm trang đăng nhập. | I am working on the login page. |
| Tôi đang kẹt ở phần thanh toán. | I am stuck on the payment part. |
| Tôi sẽ xong trước thứ Sáu. | I will finish it before Friday. |
| Chiều nay tôi định hỏi trưởng nhóm. | I am going to ask the team leader this afternoon. |

**Dán vào prompt:** `present continuous and future (am working on, will, be going to)`

**Luyện thêm:** [Present continuous](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-continuous), xong thì làm [will và going to](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous)

### 9. Điểm mạnh, điểm yếu: can, should, have to, good at

- **Công thức:** can, should + động từ gốc. Have to + động từ gốc. Good at, bad at + động từ thêm ing.
- **Dùng khi:** nói làm được gì, nên làm gì, bắt buộc phải làm gì.
- **Hay sai:** “I can to fix it” phải là “I can fix it”. “I am good at fix bugs” phải là “I am good at fixing bugs”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi có thể học công cụ mới khá nhanh. | I can learn new tools quite quickly. |
| Tôi giỏi tìm lỗi. | I am good at finding bugs. |
| Tôi nên hỏi sớm hơn khi bị kẹt. | I should ask earlier when I am stuck. |
| Tôi phải luyện nói mỗi ngày. | I have to practice speaking every day. |

**Dán vào prompt:** `can / should / have to, good at + -ing`

**Luyện thêm:** [Have to, must, should](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/have-must-should-obligation-advice)

### 10. Vì sao chọn nghề lập trình web: because, so, to

- **Công thức:** kết quả + because + lý do. Lý do + so + kết quả. To + động từ gốc để nói mục đích.
- **Dùng khi:** giải thích lý do, rất hay gặp khi phỏng vấn.
- **Hay sai:** đừng dùng cả because và so trong một câu như “vì … nên” của tiếng Việt. “For get a job” phải là “to get a job”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi chọn làm web vì thấy được kết quả nhanh. | I chose web development because I could see results quickly. |
| HTML dễ hiểu nên tôi bắt đầu từ đó. | HTML was easy to understand, so I started there. |
| Tôi học tiếng Anh để đọc tài liệu. | I am learning English to read documentation. |
| Tôi thích nghề này vì mỗi ngày một khác. | I like this job because every day is different. |

**Dán vào prompt:** `because, so, to + verb for purpose`

**Luyện thêm:** [And, but, so, because, although](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/conjunctions-or-so-because-although), [to + động từ chỉ mục đích](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/infinitive-purpose)

### 11. Một dự án tự làm: hiện tại hoàn thành

- **Công thức:** have hoặc has + dạng thứ ba của động từ. For + khoảng thời gian, since + mốc bắt đầu.
- **Dùng khi:** việc đã làm mà không nói rõ lúc nào, hoặc việc bắt đầu từ trước và còn kéo dài. Có mốc như last month thì quay về quá khứ đơn.
- **Hay sai:** “I have built it last month” phải là “I built it last month”. “I work on it for two months” phải là “I have worked on it for two months”.
- **Dạng thứ ba:** thường giống dạng thêm ed. Vài từ phải nhớ: built, made, done, written, seen, sent.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Tôi đã làm ba web nhỏ. | I have built three small web apps. |
| Tôi làm dự án này được hai tháng rồi. | I have worked on this project for two months. |
| Tôi chưa viết xong phần test. | I haven’t finished the tests yet. |
| Tháng trước tôi viết lại giao diện. | I rewrote the interface last month. |

**Dán vào prompt:** `present perfect with for / since / yet (have built)`

**Luyện thêm:** [Present perfect](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect)

### 12. Dùng AI khi code: so sánh

- **Công thức:** từ ngắn thêm er + than, từ dài dùng more + từ đó + than. Hơn tất cả thì dùng the fastest, the most useful.
- **Dùng khi:** so hai cách làm, hai công cụ, trước và sau.
- **Hay sai:** “more faster” phải là “faster”. “Good than” phải là “better than”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Viết code với AI nhanh hơn. | Coding with AI is faster. |
| Kiểm tra code của AI khó hơn tự viết. | Reviewing AI code is harder than writing it myself. |
| Code của tôi dễ đọc hơn trước. | My code is easier to read than before. |
| Đây là công cụ hữu ích nhất với tôi. | This is the most useful tool for me. |

**Dán vào prompt:** `comparatives and superlatives (faster than, more useful, the best)`

**Luyện thêm:** [So sánh hơn và nhất](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/comparative-superlative-adjectives)

### 13. Một bộ phim, game hoặc cuốn sách: who và that

- **Công thức:** người + who + động từ. Vật + that + động từ. Nếu người khác làm việc đó thì vật + that + người làm + động từ, như the book that I read.
- **Dùng khi:** nói rõ người nào, vật nào trong một câu thay vì hai câu rời.
- **Hay sai:** “A game it has many characters” phải là “a game that has many characters”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Đó là một game có nhiều nhân vật. | It is a game that has many characters. |
| Nhân vật chính là một người bị mất trí nhớ. | The main character is a man who lost his memory. |
| Tôi thích những phim có kết thúc bất ngờ. | I like movies that have a surprise ending. |
| Cuốn sách tôi đọc tuần trước khá ngắn. | The book that I read last week is quite short. |

**Dán vào prompt:** `relative clauses with who and that`

**Luyện thêm:** [Mệnh đề quan hệ](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses)

### 14. Giải thích Vue cho người mới: câu với if

- **Công thức:** if + hiện tại đơn, vế kia cũng hiện tại đơn khi điều đó luôn đúng. If + hiện tại đơn, vế kia dùng will khi nói về kết quả sắp tới.
- **Dùng khi:** giải thích cách một thứ hoạt động.
- **Hay sai:** “If the data will change” phải là “If the data changes”. Sau if không dùng will.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Nếu dữ liệu đổi, Vue cập nhật trang. | If the data changes, Vue updates the page. |
| Nếu bạn biết HTML, bạn sẽ học Vue nhanh. | If you know HTML, you will learn Vue quickly. |
| Nếu component quá dài, tôi tách nó ra. | If a component is too long, I split it. |
| Nếu bạn quên lưu file, trang sẽ không đổi. | If you forget to save the file, the page won’t change. |

**Dán vào prompt:** `if sentences, zero and first conditional`

**Luyện thêm:** [Câu điều kiện](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second), chỉ làm phần zero và first

### 15. Một request đi từ trình duyệt tới database: câu bị động

- **Công thức:** am, is, are + dạng thứ ba của động từ. Chuyện quá khứ dùng was, were. Thêm by nếu cần nói ai làm.
- **Dùng khi:** quan tâm chuyện gì xảy ra hơn là ai làm. Tài liệu kỹ thuật dùng rất nhiều.
- **Hay sai:** “The request is send” phải là “The request is sent”. “Data saved in the database” phải là “The data is saved in the database”.

| Tiếng Việt | Tiếng Anh |
| --- | --- |
| Request được gửi tới server. | The request is sent to the server. |
| Route được Laravel kiểm tra trước. | The route is checked by Laravel first. |
| Dữ liệu được lưu trong database. | The data is stored in the database. |
| Kết quả được trả về dạng JSON. | The result is returned as JSON. |

**Dán vào prompt:** `passive voice (is sent, is stored, is returned)`

**Luyện thêm:** [Câu bị động](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives)

## Phần 4: Kiểm tra 20 câu

Làm đúng hai lần: trong tuần 26/12 đến 1/1 và ngày 28/3. Mỗi lần 10 phút, không tra cứu. Viết đáp án ra giấy rồi mới xem phần cuối.

### Câu hỏi

| Số | Câu | Lựa chọn |
| --- | --- | --- |
| 1 | The new tool is very \_\_\_\_. | A use, B useful, C usefully, D usefulness |
| 2 | Please read the \_\_\_\_ carefully. | A instruct, B instructive, C instructed, D instructions |
| 3 | She answers every email \_\_\_\_. | A quickly, B quick, C quickness, D quicken |
| 4 | They \_\_\_\_ from Da Nang. | A is, B am, C are, D be |
| 5 | My brother \_\_\_\_ in a small office. | A work, B working, C to work, D works |
| 6 | \_\_\_\_ your manager speak English? | A Do, B Does, C Is, D Are |
| 7 | There \_\_\_\_ two meeting rooms on this floor. | A are, B is, C has, D have |
| 8 | We want \_\_\_\_ the price before Monday. | A check, B checking, C to check, D checked |
| 9 | He \_\_\_\_ his laptop at home yesterday. | A leaves, B left, C leaving, D has left |
| 10 | I didn’t \_\_\_\_ your message last night. | A saw, B seen, C seeing, D see |
| 11 | The meeting starts \_\_\_\_ nine o’clock. | A at, B on, C in, D to |
| 12 | I \_\_\_\_ dinner when you called. | A cook, B am cooking, C was cooking, D have cooked |
| 13 | Be quiet, please. The baby \_\_\_\_. | A sleep, B slept, C sleeps, D is sleeping |
| 14 | You should \_\_\_\_ a backup every week. | A to make, B make, C making, D made |
| 15 | The shop was closed, \_\_\_\_ we went home. | A because, B although, C so, D to |
| 16 | We \_\_\_\_ here since 2022. | A have lived, B live, C lived, D are living |
| 17 | This road is \_\_\_\_ than the old one. | A wide, B widest, C more wide, D wider |
| 18 | The man \_\_\_\_ called this morning is my uncle. | A which, B who, C he, D where |
| 19 | If it \_\_\_\_ tomorrow, we will stay home. | A will rain, B raining, C rained, D rains |
| 20 | These phones \_\_\_\_ in Vietnam. | A make, B made, C are made, D are making |

### Đáp án

Lần đầu chỉ ghi lại số câu đúng và số thứ tự câu sai, rồi đừng xem lại phần này đến 28/3. Câu sai thuộc thẻ nào thì đến đề đó học kỹ hơn.

| Số | Đáp án | Thuộc thẻ |
| --- | --- | --- |
| 1 | B | Quy tắc gốc 4, loại từ |
| 2 | D | Quy tắc gốc 4, loại từ |
| 3 | A | Quy tắc gốc 4, loại từ |
| 4 | C | Thẻ 1 |
| 5 | D | Thẻ 2 |
| 6 | B | Thẻ 2 |
| 7 | A | Thẻ 3 |
| 8 | C | Thẻ 4 |
| 9 | B | Thẻ 5 |
| 10 | D | Thẻ 6 |
| 11 | A | Thẻ 6 |
| 12 | C | Thẻ 7 |
| 13 | D | Thẻ 8 |
| 14 | B | Thẻ 9 |
| 15 | C | Thẻ 10 |
| 16 | A | Thẻ 11 |
| 17 | D | Thẻ 12 |
| 18 | B | Thẻ 13 |
| 19 | D | Thẻ 14 |
| 20 | C | Thẻ 15 |

## Phần 5: Cào bài

Bấm nút Cào bài, hoặc chạy từng bước bằng tay, lọc và duyệt xong thì xuất ra file JSON cho web đọc. Bản web trên mạng không phải cào gì nên vẫn không cần server. Hai nguồn dùng ở đây đều cho phép đăng lại.

### Nguồn

| Nguồn | Lấy gì | Số lượng | Quyền dùng |
| --- | --- | --- | --- |
| VOA Learning English, mục [Everyday Grammar](https://learningenglish.voanews.com/p/9392.html) | Bài giảng ngữ pháp | 137 link trong 8 trang chủ đề, có vài link trùng | [Phạm vi công cộng](https://learningenglish.voanews.com/p/6861.html), chỉ cần ghi nguồn. Trừ nội dung của AP, Reuters, AFP |
| Tatoeba, bản gom của [ManyThings](https://www.manythings.org/anki/) | Cặp câu Anh Việt để làm bài tập | 12.628 cặp trong một file zip | CC BY, phải giữ dòng ghi công ở cột thứ ba |

**Không dùng**

- **British Council:** [không cho đăng lại trên web khác](https://www.britishcouncil.org/terms). Chỉ để link cho người học tự mở.
- **Bộ luật của LanguageTool:** đã tải về thử. Câu ví dụ phần lớn là lỗi gõ phím, không hợp người học lại từ gốc.

**Vì sao cào một lần là đủ:** bài mới nhất trong [danh sách Everyday Grammar](https://learningenglish.voanews.com/z/4456) đề ngày 20/3/2025, nên không có gì mới để cào định kỳ. Cần câu mới thì dùng nút Lấy bài mới.

### Chạy thử được gì

Thử bước tạo câu với 2.500 cặp câu Anh Việt thật của Tatoeba, ra **413 câu trắc nghiệm**. File ManyThings lớn gấp 5 lần nên ước chừng được cỡ 2.000 câu.

| Điểm ngữ pháp | Thẻ | Số câu ra | Đủ dùng không |
| --- | --- | --- | --- |
| Can, should, will + gốc | 9 | 134 | Dư |
| Want, need, decide + to | 4 | 68 | Dư |
| Đang làm, be + ing | 8 | 64 | Dư |
| He/she thêm s | 2 | 61 | Dư |
| Didn’t + gốc | 6 | 26 | Đủ |
| In, on, at chỉ thời gian | 6 | 23 | Đủ |
| Quá khứ đơn có mốc thời gian | 5 | 14 | Đủ khi dùng file lớn |
| So sánh hơn | 12 | 7 | Đủ khi dùng file lớn |
| Have + dạng thứ ba | 11 | 6 | Đủ khi dùng file lớn |
| There is, there are | 3 | 5 | Vừa đủ |
| Enjoy, keep + ing | 4 | 3 | Thiếu, nhưng thẻ 4 đã đủ nhờ want to |
| Câu với if | 14 | 2 | Thiếu |

Thẻ 1, 7, 10, 13 và 15 chưa viết luật tạo câu. Thẻ nào thiếu thì bù bằng nút Lấy bài mới.

Đọc tay 60 câu ngẫu nhiên thì **5 câu có vấn đề:** 1 câu nhận nhầm từ khác thành động từ, 1 câu có hai đáp án, 3 câu bản dịch tiếng Việt lệch nghĩa. Vì vậy phải có bước duyệt.

### Thư mục

```text
tools/cao/
  nguon.json       link VOA theo từng bài
  1-tai.mjs        tải HTML và file câu, lưu vào raw/
  2-tach.mjs       tách bài giảng từ HTML
  3-kiem-the.mjs   kiểm thẻ tiếng Việt với bài gốc
  4-tao-cau.mjs    tạo câu trắc nghiệm từ cặp câu
  5-loc.mjs        máy lọc
  6-duyet.mjs      xuất lô cho Gemini, đọc kết quả, so đáp án
  7-xuat.mjs       ghi ra kho/
  raw/             file gốc, cho vào .gitignore
  test/            1 file HTML và 20 cặp câu mẫu
kho/
  bai/02.json      bài giảng
  cau/02.json      câu trắc nghiệm, web chỉ tải file của bài đang học
  nguon.txt        ghi công VOA và Tatoeba
```

Node 22 trở lên, thêm `cheerio` để tách HTML và `compromise` để chia động từ. Hai thư viện này chỉ chạy trên máy tính, không vào web.

### Các bước

#### Bước 1: tải về

- Đi từ 8 trang chủ đề: `/p/9393`, `9394`, `9395`, `9403`, `9404`, `9413`, `9414`, `9425`, đuôi `.html`. Lấy mọi link có dạng `/a/tên-bài/số.html`.
- Không dùng nút Load more, vì [robots.txt](https://learningenglish.voanews.com/robots.txt) cấm đường dẫn có `?p=`.
- Mỗi 3 giây tải một trang, đặt User-Agent có email liên hệ. Lỗi 429 hoặc 5xx thì chờ lâu dần, thử lại tối đa 3 lần. Cả bộ mất khoảng 8 phút.
- Lưu nguyên HTML vào `raw/`. File có rồi thì không tải lại.
- Tải `vie-eng.zip`, giải nén ra file có ba cột: tiếng Anh, tiếng Việt, dòng ghi công.

**Xong khi:** chạy lần hai không gửi request nào.

#### Bước 2: tách bài giảng

- Mở một file trong `raw/` bằng DevTools trước rồi mới viết bộ chọn CSS. Lúc viết plan chưa xem được HTML gốc nên không ghi bộ chọn ở đây.
- Lấy tiêu đề, link, ngày, các đoạn văn, mục “Words in This Story” và dòng ghi người viết.
- Bỏ mục Related, Forum và chân trang.
- Dòng ghi công có AP, Reuters hoặc AFP thì bỏ cả bài.

**Xong khi:** mọi bài trong `nguon.json` tách được trên 300 từ, bài nào không đạt thì in cảnh báo.

#### Bước 3: soạn lại thành tiếng Việt

Bài VOA viết bằng tiếng Anh, hơi khó với người mất gốc. 15 thẻ ở [phần 3](#phần-3-ngữ-pháp-15-đề) đã có sẵn, bài từ loại dùng luôn Bốn quy tắc gốc, nên chỉ cần làm 8 bài còn lại.

```text
Using ONLY the article below, write a grammar card in simple Vietnamese for a beginner.

CONG THUC
(the pattern, 2 lines at most)
DUNG KHI
(when to use it, 2 lines at most)
HAY SAI
(one common mistake) => (correct version)
VI DU
(4 English example sentences copied word for word from the article) => (Vietnamese translation)

If the article does not cover a part, write KHONG CO. Do not add outside knowledge.

(dán nội dung bài)
```

Script kiểm hai điều: mọi câu tiếng Anh trong phần VI DU phải có nguyên văn trong bài gốc, và đủ bốn mục. Phần HAY SAI thường không có trong bài gốc nên để KHONG CO cũng được. Sau đó mở một đoạn chat mới, dán bài gốc và thẻ, hỏi “câu nào trong thẻ không đúng với bài gốc”.

**Xong khi:** 8 thẻ qua cả hai vòng kiểm.

#### Bước 4: tạo câu trắc nghiệm

Lấy câu tiếng Anh, khoét một chỗ, sinh 3 lựa chọn sai từ các dạng của chính từ đó. Luật nào cũng phải có dấu hiệu khiến chỉ một đáp án đúng.

| Luật | Dấu hiệu bắt buộc trong câu | 4 lựa chọn |
| --- | --- | --- |
| He/she thêm s | Chủ ngữ là he, she, it, tên người, đứng đầu câu | write, writes, writing, to write |
| Didn’t + gốc | Didn’t đứng ngay trước chỗ trống | give, gave, giving, gives |
| Quá khứ đơn | Có yesterday, last, ago hoặc năm cụ thể | go, goes, went, going |
| Can, should, will | Trợ động từ đứng ngay trước | show, to show, showing, shows |
| Want, need, decide | Động từ đó đứng ngay trước | buy, to buy, buying, bought |
| Be + ing | Am, is, are, was, were đứng ngay trước | learn, learns, learning, to learn |
| In, on, at | Ngay sau là giờ, thứ, tháng hoặc năm | in, on, at, to |
| So sánh hơn | Có than ngay sau | old, older, oldest, most old |
| Have + dạng thứ ba | Có for, since, yet hoặc ever | change, changing, changed, changes |
| If + hiện tại | Vế kia có will hoặc won’t | rain, rains, will rain, raining |

- Trộn thứ tự lựa chọn khi xuất, để đáp án không nằm cố định một chỗ.
- Lời giải thích viết sẵn theo luật, không cần AI. Ví dụ: “Chủ ngữ là he nên động từ thêm s”.
- Động từ nhân đôi chữ cuối dễ sai, ví dụ taller bị đổi về “tal”. Tra được bằng bảng từ nhỏ viết tay.

#### Bước 5: máy lọc

Bỏ câu khi:

- Dài dưới 4 hoặc trên 12 từ, hoặc có từ dài hơn 11 chữ cái.
- Không đủ 4 lựa chọn khác nhau, hoặc trùng câu đã có.
- Có từ trong danh sách cấm, cả tiếng Anh lẫn tiếng Việt: tình dục, bạo lực, chửi thề. Lần chạy thử có lọt vài câu kiểu này.
- Một động từ đã xuất hiện 3 lần trong cùng một bài, để không lặp mãi want, go, see.

Mỗi bài giữ tối đa 40 câu, ưu tiên câu ngắn.

#### Bước 6: Gemini duyệt

Xuất từng lô 30 câu kèm bản dịch tiếng Việt, không kèm đáp án.

```text
Check these grammar questions. Solve each one yourself.
Reply with one line per question: number, then codes. No explanations.

- Write the letter of the correct option. If several options are possible, write all of them.
- Add X if the English sounds unnatural.
- Add V if the Vietnamese does not match the English.
- Add N if it is not suitable for a general learner.

Example: 1 B
Example: 2 AC
Example: 3 B V

(script điền 30 câu)
```

- Chỉ giữ câu có đúng một chữ cái, trùng đáp án và không kèm mã nào. Dòng bị thiếu tính là trượt.
- Câu chỉ dính mã V thì giữ lại, bỏ bản dịch.
- Mỗi bài duyệt 20 câu trước là đủ, bốn thẻ đầu mất khoảng 4 lô. Phần còn lại duyệt dần khi sắp hết bài.
- Cài sẵn 2 câu sai đáp án vào mỗi lô. Gemini không bắt được cả hai thì bỏ kết quả lô đó, duyệt lại ở đoạn chat mới.

#### Bước 7: xuất kho

```json
{
  "id": "02-7f3a9c",
  "bai": 2,
  "cau": "He [...] beautiful poems.",
  "chon": ["compose", "composes", "composing", "to compose"],
  "dung": 1,
  "giaiThich": "Chủ ngữ là he nên động từ thêm s.",
  "viet": "Anh ấy sáng tác những bài thơ đẹp.",
  "nguon": "dòng ghi công lấy từ cột thứ ba"
}
```

`id` phải giữ nguyên giữa các lần xuất, tạo từ mã băm của câu tiếng Anh. Nếu đánh số thứ tự thì chạy lại là lịch sử làm bài gắn nhầm sang câu khác.

Trong web có một dòng nguồn: VOA Learning English và Tatoeba, CC BY.

### Bài VOA cho từng thẻ

| Thẻ | Bài VOA |
| --- | --- |
| 1. To be và hiện tại đơn | [An Introduction to Verb Tenses](https://learningenglish.voanews.com/a/an-introduction-to-verb-tenses/3123576.html) |
| 2. Phủ định, câu hỏi | [Forming Questions, Part 2](https://learningenglish.voanews.com/a/forming-questions-part-2-yes-no-questions/4565799.html) |
| 3. Số nhiều, a và the | [Understanding Noncount Nouns](https://learningenglish.voanews.com/a/everyday-grammar-understanding-noncount-nouns/3193621.html) |
| 4. Want to, enjoy doing | [Gerunds and Infinitives](https://learningenglish.voanews.com/a/everyday-grammar-gerunds-infinitives/2722827.html) |
| 5. Quá khứ đơn | [Simple Past and Present Perfect](https://learningenglish.voanews.com/a/everyday-grammar-simple-past-and-present-perfect/2752310.html) |
| 6. In, on, at | [In, On and At](https://learningenglish.voanews.com/a/learn-prepositions-in-on-at/3073690.html) |
| 7. Quá khứ tiếp diễn | [Are You Learning the Progressive Tenses?](https://learningenglish.voanews.com/a/are-you-learning-the-progressive-tenses/3628468.html) |
| 8. Will, going to | [Fun with Future Tenses](https://learningenglish.voanews.com/a/everyday-grammar-fun-with-future-tenses/2935173.html) |
| 9. Can, should, have to | [You Really Should Learn Modals!](https://learningenglish.voanews.com/a/you-really-should-learn-modals-everyday-gramamr/3355517.html) |
| 10. To chỉ mục đích | [Common Ways to Express Purpose](https://learningenglish.voanews.com/a/common-ways-to-express-purpose/3836668.html) |
| 11. Hiện tại hoàn thành | [A Journey with the Present Perfect](https://learningenglish.voanews.com/a/a-journey-with-the-present-perfect-part-one-/5752780.html), [For or Since](https://learningenglish.voanews.com/a/for-or-since-what-is-the-difference/3097366.html) |
| 12. So sánh | [Comparatives and Superlatives](https://learningenglish.voanews.com/a/everyday-grammar-comparatives-superlatives/2989386.html) |
| 13. Who và that | [Relative Pronouns](https://learningenglish.voanews.com/a/everyday-grammar-relative-pronouns/2793920.html) |
| 14. Câu với if | [If You Learn Conditionals](https://learningenglish.voanews.com/a/if-you-learn-conditionals-you-ll-be-glad-you-did-/3173342.html) |
| 15. Câu bị động | [Using the Passive Voice](https://learningenglish.voanews.com/a/using-the-passive-voice/3247545.html) |
| Từ loại | Dùng “Bốn quy tắc gốc” ở [phần 3](#phần-3-ngữ-pháp-15-đề), không cần cào |
| Đại từ | [I or Me?](https://learningenglish.voanews.com/a/which-pronoun-is-correct-i-or-me/3472933.html) |
| Câu hỏi với what, where | [Question Words](https://learningenglish.voanews.com/a/everyday-grammar-question-words/5513164.html) |
| Giới từ nơi chốn | [In, On and At](https://learningenglish.voanews.com/a/learn-prepositions-in-on-at/3073690.html) |
| Từ chỉ mức thường xuyên | [Understanding Adverbs: Always](https://learningenglish.voanews.com/a/everyday-grammar/3597426.html) |
| Kể lại lời người khác | [Level 2 bài 20](https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-20/4254704.html) |
| Some, any, much, many | Chưa thấy bài hợp |
| Used to | [Level 2 bài 16](https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-16/4198066.html) |
| Too và enough | Chưa thấy bài hợp |

Bảng này chọn theo tiêu đề, chưa đọc hết từng bài. Bài nào mở ra thấy lệch thì tìm bài khác trong 137 link đã tải. Hai bài chưa có nguồn thì tự viết hoặc để link British Council. Hai bài Level 2 nằm ngoài 8 trang chủ đề nên phải tải riêng theo link trong bảng.

### Thứ tự làm

Hai việc đầu đã xong. Các việc còn lại làm dần bằng nút Cào cả loạt ở màn Ngữ pháp.

- [ ] Bước 1 làm trước hết, kể cả khi chưa làm các bước khác. Trang VOA đã lâu không có bài mới, lỡ đóng thì vẫn còn file gốc.
- [ ] Bước 4 và 5 với bốn luật ra nhiều câu nhất: can/should, want to, be + ing, he/she thêm s.
- [ ] Bước 6 với đúng một lô 30 câu. Gemini loại từ 10 câu trở xuống thì duyệt tiếp 3 lô nữa, loại nhiều hơn thì sửa luật trước.
- [ ] Bước 7, cho web đọc thử một file.
- [ ] Thêm các luật còn lại, rồi mới làm bước 2 và 3 cho 8 bài lý thuyết.

**Điểm dừng:** đủ 20 câu đã duyệt cho mỗi thẻ 2, 4, 8 và 9 là ngừng cào. Thẻ 2 và 4 để ôn lại phần đã học, thẻ 8 và 9 cho hai đề ngay sau Tết. Thẻ 1 và 3 cào ra ít, dùng prompt ra đề ở mục Kho ngữ pháp, [phần 1](#phần-1-kế-hoạch), để bù. Các thẻ sau làm dần.

### Test cần có

- Tách bài: file HTML mẫu ra đúng tiêu đề, không lẫn mục Related.
- Tạo câu: 20 cặp mẫu ra đúng số câu, câu “Tom can barely see” không được khoét chữ barely.
- Duyệt: câu hai đáp án, câu sai đáp án và dòng thiếu đều bị loại.
- Xuất: chạy hai lần ra cùng một `id`.

## Phần 6: File lich.json

Lịch gốc. Bản web đang đọc là `public/content/schedule.json`, tên trường đã đổi sang tiếng Anh. Phần nghe và đọc không nằm trong lịch này, web tự chọn phần đề kế tiếp.

| Trường | Là gì |
| --- | --- |
| `tenDe` | Tên 15 đề |
| `buoc` | Các bước của ngày 1, 2 và 3 trong vòng 3 ngày |
| `buoi` | 45 buổi học theo thứ tự. `duKien` là ngày dự kiến, `them` là phần “Rảnh thì thêm” |
| `ngayRieng` | 39 ngày không có buổi mới. `loai` là `cuoiTuan`, `duPhong`, `nghi`, `code`, `cua` hoặc `hen` |

```json
{
  "tu": "2027-01-04",
  "den": "2027-03-28",
  "tenDe": {"1": "Giới thiệu bản thân", "2": "Công việc và một ngày làm việc", "3": "Nơi đang sống hoặc quê mình", "4": "Cuối tuần thường làm gì", "5": "Lần thắng giải hackathon năm 2023", "6": "Một chuyến đi đáng nhớ", "7": "Một bug khó đã sửa", "8": "Báo tiến độ và chỗ đang kẹt", "9": "Điểm mạnh, điểm yếu", "10": "Vì sao chọn nghề lập trình web", "11": "Một dự án tự làm", "12": "Dùng AI khi code", "13": "Một bộ phim, game hoặc cuốn sách", "14": "Giải thích Vue cho người mới", "15": "Một request đi từ trình duyệt tới database"},
  "buoc": {
    "1": ["Ôn flashcard, 3 phút", "Đọc thẻ ngữ pháp, 3 phút", "Nói, bí thì chen tiếng Việt, 1 đến 2 phút", "Gửi Gemini và đọc câu sửa, 6 phút"],
    "2": ["Ôn flashcard, 3 phút", "Nghe bài và trả lời 2 câu hỏi, 3 phút", "Đọc bài và xem 4 từ mới, 4 phút", "Nói lại và đếm chỗ bí, 2 phút"],
    "3": ["Nghe lại bài và nói theo, 3 phút", "Nói hết giờ, không nhìn gì, 2 phút", "Gửi Gemini và ghi số chỗ bí, 6 phút"]
  },
  "buoi": [
    {"de": 1, "ngay": 1, "duKien": "2027-01-04", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be"}, {"ten": "Nghe VOA Level 1 bài 16: Where Are You From?", "link": "https://learningenglish.voanews.com/a/3355849.html"}]},
    {"de": 1, "ngay": 2, "duKien": "2027-01-05", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be"}, {"ten": "Nghe VOA Level 1 bài 17: Are You Free on Friday?", "link": "https://learningenglish.voanews.com/a/3355785.html"}]},
    {"de": 1, "ngay": 3, "duKien": "2027-01-06", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3123576.html"}, {"ten": "Nghe VOA Level 1 bài 18: She Always Does That", "link": "https://learningenglish.voanews.com/a/3357748.html"}, {"ten": "Gemini Live"}]},
    {"de": 2, "ngay": 1, "duKien": "2027-01-07", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple"}, {"ten": "Nghe VOA Level 1 bài 19: When Do I Start?", "link": "https://learningenglish.voanews.com/a/3357760.html"}]},
    {"de": 2, "ngay": 2, "duKien": "2027-01-08", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple"}, {"ten": "Nghe VOA Level 1 bài 20: What Can You Do?", "link": "https://learningenglish.voanews.com/a/3384429.html"}]},
    {"de": 2, "ngay": 3, "duKien": "2027-01-11", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/4565799.html"}, {"ten": "Nghe VOA Level 1 bài 21: Can You Come to the Party?", "link": "https://learningenglish.voanews.com/a/3406732.html"}, {"ten": "Gemini Live"}]},
    {"de": 3, "ngay": 1, "duKien": "2027-01-12", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are"}, {"ten": "Nghe VOA Level 1 bài 22: Next Summer...", "link": "https://learningenglish.voanews.com/a/3397314.html"}]},
    {"de": 3, "ngay": 2, "duKien": "2027-01-13", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are"}, {"ten": "Nghe VOA Level 1 bài 23: What Do You Want?", "link": "https://learningenglish.voanews.com/a/3413753.html"}]},
    {"de": 3, "ngay": 3, "duKien": "2027-01-14", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3193621.html"}, {"ten": "Nghe VOA Level 1 bài 24: Yesterday Was Amazing!", "link": "https://learningenglish.voanews.com/a/3439164.html"}, {"ten": "Gemini Live"}]},
    {"de": 4, "ngay": 1, "duKien": "2027-01-18", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive"}, {"ten": "Nghe VOA Level 1 bài 25: Watch Out!", "link": "https://learningenglish.voanews.com/a/3431138.html"}]},
    {"de": 4, "ngay": 2, "duKien": "2027-01-19", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive"}, {"ten": "Nghe VOA Level 1 bài 26: This Game Is Fun!", "link": "https://learningenglish.voanews.com/a/3457248.html"}]},
    {"de": 4, "ngay": 3, "duKien": "2027-01-20", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/2722827.html"}, {"ten": "Nghe VOA Level 1 bài 27: I Can't Come In", "link": "https://learningenglish.voanews.com/a/3457316.html"}, {"ten": "Gemini Live"}]},
    {"de": 5, "ngay": 1, "duKien": "2027-01-21", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-irregular-verbs"}, {"ten": "Nghe VOA Level 1 bài 28: I Passed It!", "link": "https://learningenglish.voanews.com/a/3487865.html"}]},
    {"de": 5, "ngay": 2, "duKien": "2027-01-22", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-irregular-verbs"}, {"ten": "Nghe VOA Level 1 bài 29: A Long Time Ago", "link": "https://learningenglish.voanews.com/a/3509519.html"}]},
    {"de": 5, "ngay": 3, "duKien": "2027-01-25", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/2752310.html"}, {"ten": "Nghe VOA Level 1 bài 30: Rolling on the River", "link": "https://learningenglish.voanews.com/a/3522798.html"}, {"ten": "Gemini Live"}]},
    {"de": 6, "ngay": 1, "duKien": "2027-01-26", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on"}, {"ten": "Nghe VOA Level 1 bài 31: Take Me Out to the Ball Game", "link": "https://learningenglish.voanews.com/a/3535235.html"}]},
    {"de": 6, "ngay": 2, "duKien": "2027-01-27", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on"}, {"ten": "Nghe VOA Level 1 bài 32: Welcome to the Treehouse!", "link": "https://learningenglish.voanews.com/a/3547306.html"}]},
    {"de": 6, "ngay": 3, "duKien": "2027-01-28", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3073690.html"}, {"ten": "Nghe VOA Level 1 bài 33: Learning America's Sport", "link": "https://learningenglish.voanews.com/a/3555047.html"}, {"ten": "Gemini Live"}]},
    {"de": 7, "ngay": 1, "duKien": "2027-02-01", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple"}, {"ten": "Nghe VOA Level 1 bài 34: What Will I Do?", "link": "https://learningenglish.voanews.com/a/3566043.html"}]},
    {"de": 7, "ngay": 2, "duKien": "2027-02-02", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple"}, {"ten": "Nghe VOA Level 1 bài 35: Let's Make Dinner!", "link": "https://learningenglish.voanews.com/a/3571922.html"}]},
    {"de": 7, "ngay": 3, "duKien": "2027-02-03", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3628468.html"}, {"ten": "Nghe VOA Level 1 bài 36: I Can Fix This!", "link": "https://learningenglish.voanews.com/a/3568962.html"}, {"ten": "Gemini Live"}]},
    {"de": 8, "ngay": 1, "duKien": "2027-02-15", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-continuous"}, {"ten": "Nghe VOA Level 1 bài 37: Let's Agree to Disagree", "link": "https://learningenglish.voanews.com/a/3574029.html"}]},
    {"de": 8, "ngay": 2, "duKien": "2027-02-16", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-continuous"}, {"ten": "Nghe VOA Level 1 bài 38: She's My Best Friend!", "link": "https://learningenglish.voanews.com/a/3591967.html"}]},
    {"de": 8, "ngay": 3, "duKien": "2027-02-17", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/2935173.html"}, {"ten": "Nghe VOA Level 1 bài 39: It's Unbelievable!", "link": "https://learningenglish.voanews.com/a/3598920.html"}, {"ten": "Gemini Live"}]},
    {"de": 9, "ngay": 1, "duKien": "2027-02-18", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/have-must-should-obligation-advice"}, {"ten": "Nghe VOA Level 1 bài 40: The Woods Are Alive", "link": "https://learningenglish.voanews.com/a/3630341.html"}]},
    {"de": 9, "ngay": 2, "duKien": "2027-02-19", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/have-must-should-obligation-advice"}, {"ten": "Nghe VOA Level 1 bài 41: Teamwork Works Best With a Team", "link": "https://learningenglish.voanews.com/a/3635015.html"}]},
    {"de": 9, "ngay": 3, "duKien": "2027-02-22", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3355517.html"}, {"ten": "Nghe VOA Level 1 bài 42: I Was Minding My Own Business", "link": "https://learningenglish.voanews.com/a/3647264.html"}, {"ten": "Gemini Live"}]},
    {"de": 10, "ngay": 1, "duKien": "2027-02-23", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/conjunctions-or-so-because-although"}, {"ten": "Nghe VOA Level 1 bài 43: Time for Plan B", "link": "https://learningenglish.voanews.com/a/3666458.html"}]},
    {"de": 10, "ngay": 2, "duKien": "2027-02-24", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/conjunctions-or-so-because-although"}, {"ten": "Nghe VOA Level 1 bài 44: Making Healthy Choices", "link": "https://learningenglish.voanews.com/a/3688552.html"}]},
    {"de": 10, "ngay": 3, "duKien": "2027-02-25", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3836668.html"}, {"ten": "Nghe VOA Level 1 bài 45: This Land is Your Land", "link": "https://learningenglish.voanews.com/a/3710209.html"}, {"ten": "Gemini Live"}]},
    {"de": 11, "ngay": 1, "duKien": "2027-03-01", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect"}, {"ten": "Nghe VOA Level 1 bài 46: May I Borrow That?", "link": "https://learningenglish.voanews.com/a/3723588.html"}]},
    {"de": 11, "ngay": 2, "duKien": "2027-03-02", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect"}, {"ten": "Nghe VOA Level 1 bài 47: How Can I Help?", "link": "https://learningenglish.voanews.com/a/3737352.html"}]},
    {"de": 11, "ngay": 3, "duKien": "2027-03-03", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/5752780.html"}, {"ten": "Nghe VOA Level 1 bài 48: Have You Ever ...?", "link": "https://learningenglish.voanews.com/a/3753664.html"}, {"ten": "Gemini Live"}]},
    {"de": 12, "ngay": 1, "duKien": "2027-03-04", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/comparative-superlative-adjectives"}, {"ten": "Nghe VOA Level 1 bài 49: Operation Spy!", "link": "https://learningenglish.voanews.com/a/3763537.html"}]},
    {"de": 12, "ngay": 2, "duKien": "2027-03-05", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/comparative-superlative-adjectives"}, {"ten": "Nghe VOA Level 1 bài 50: Back to School", "link": "https://learningenglish.voanews.com/a/3771173.html"}]},
    {"de": 12, "ngay": 3, "duKien": "2027-03-08", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/2989386.html"}, {"ten": "Nghe VOA Level 1 bài 51: A Good Habit", "link": "https://learningenglish.voanews.com/a/3773577.html"}, {"ten": "Gemini Live"}]},
    {"de": 13, "ngay": 1, "duKien": "2027-03-09", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses"}, {"ten": "Nghe VOA Level 1 bài 52: Taking Chances", "link": "https://learningenglish.voanews.com/a/3805454.html"}]},
    {"de": 13, "ngay": 2, "duKien": "2027-03-10", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses"}, {"ten": "Nghe VOA Level 2 bài 1: Budget Cuts", "link": "https://learningenglish.voanews.com/a/3960391.html"}]},
    {"de": 13, "ngay": 3, "duKien": "2027-03-11", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/2793920.html"}, {"ten": "Nghe VOA Level 2 bài 2: The Interview", "link": "https://learningenglish.voanews.com/a/3960471.html"}, {"ten": "Gemini Live"}]},
    {"de": 14, "ngay": 1, "duKien": "2027-03-15", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second"}, {"ten": "Nghe VOA Level 2 bài 3: He Said - She Said", "link": "https://learningenglish.voanews.com/a/4027340.html"}]},
    {"de": 14, "ngay": 2, "duKien": "2027-03-16", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second"}, {"ten": "Nghe VOA Level 2 bài 4: Run Away With the Circus!", "link": "https://learningenglish.voanews.com/a/4034187.html"}]},
    {"de": 14, "ngay": 3, "duKien": "2027-03-17", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3173342.html"}, {"ten": "Nghe VOA Level 2 bài 5: Greatest Vacation of All Time", "link": "https://learningenglish.voanews.com/a/4035571.html"}, {"ten": "Gemini Live"}]},
    {"de": 15, "ngay": 1, "duKien": "2027-03-18", "them": [{"ten": "Bài tập ngữ pháp", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives"}, {"ten": "Nghe VOA Level 2 bài 6: Will It Float?", "link": "https://learningenglish.voanews.com/a/4064553.html"}]},
    {"de": 15, "ngay": 2, "duKien": "2027-03-19", "them": [{"ten": "Bài tập ngữ pháp trong kho", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives"}, {"ten": "Nghe VOA Level 2 bài 7: Tip Your Tour Guide", "link": "https://learningenglish.voanews.com/a/4064769.html"}]},
    {"de": 15, "ngay": 3, "duKien": "2027-03-22", "them": [{"ten": "Đọc VOA", "link": "https://learningenglish.voanews.com/a/3247545.html"}, {"ten": "Nghe VOA Level 2 bài 8: The Best Barbecue", "link": "https://learningenglish.voanews.com/a/4073994.html"}, {"ten": "Gemini Live"}]}
  ],
  "ngayRieng": {
    "2027-01-09": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Từ loại", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/adverbials-manner"}, {"ten": "Docs và video 30 phút"}]},
    "2027-01-10": {"loai": "code", "ten": "Duyệt thêm câu"},
    "2027-01-15": {"loai": "duPhong", "ten": "Bù ngày lỡ hoặc nói lại đề yếu nhất trong đề 1 đến 3"},
    "2027-01-16": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Đại từ", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/personal-pronouns-possessives"}, {"ten": "Docs và video 30 phút"}]},
    "2027-01-17": {"loai": "cua", "ten": "Cửa 2: đếm số ngày đã nói và số chỗ bí"},
    "2027-01-23": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao"},
    "2027-01-24": {"loai": "code", "ten": "Sửa bước phiền nhất"},
    "2027-01-29": {"loai": "duPhong", "ten": "Bù ngày lỡ hoặc học lại đề chưa đạt"},
    "2027-01-30": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Câu hỏi what, where, when", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/question-words"}, {"ten": "Docs và video 30 phút"}]},
    "2027-01-31": {"loai": "code", "ten": "Duyệt thêm câu"},
    "2027-02-04": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-05": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-06": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-07": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-08": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-09": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-10": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-11": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-12": {"loai": "nghi", "ten": "Nghỉ Tết. Rảnh thì ôn flashcard 5 phút"},
    "2027-02-13": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Giới từ nơi chốn", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/prepositions-place"}, {"ten": "Docs và video 30 phút"}]},
    "2027-02-14": {"loai": "cuoiTuan", "ten": "Nghỉ, hoặc bù một buổi lỡ"},
    "2027-02-20": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Some, any, much, many", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable"}, {"ten": "Docs và video 30 phút"}]},
    "2027-02-21": {"loai": "cuoiTuan", "ten": "Nghỉ, hoặc bù một buổi lỡ"},
    "2027-02-26": {"loai": "duPhong", "ten": "Bù ngày lỡ hoặc học lại đề chưa đạt"},
    "2027-02-27": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Từ chỉ mức thường xuyên", "link": "https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency"}, {"ten": "Docs và video 30 phút"}]},
    "2027-02-28": {"loai": "cua", "ten": "Đề ETS giữa chặng 200 câu, 2 giờ"},
    "2027-03-06": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Used to", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to"}, {"ten": "Docs và video 30 phút"}]},
    "2027-03-07": {"loai": "hen", "ten": "Nói 30 phút với bạn học hoặc đồng nghiệp"},
    "2027-03-12": {"loai": "duPhong", "ten": "Bù ngày lỡ hoặc học lại đề chưa đạt"},
    "2027-03-13": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Too và enough", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/using-enough"}, {"ten": "Docs và video 30 phút"}]},
    "2027-03-14": {"loai": "cuoiTuan", "ten": "Nghỉ, hoặc bù một buổi lỡ"},
    "2027-03-20": {"loai": "cuoiTuan", "ten": "Làm bù phần đề còn lại, ôn flashcard, lưu bản sao", "them": [{"ten": "Ngữ pháp thêm: Kể lại lời người khác", "link": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements"}, {"ten": "Docs và video 30 phút"}]},
    "2027-03-21": {"loai": "hen", "ten": "Nói 30 phút với bạn học hoặc đồng nghiệp"},
    "2027-03-23": {"loai": "duPhong", "ten": "Kiểm lại đề 12, học lại đề chưa đạt"},
    "2027-03-24": {"loai": "duPhong", "ten": "Học lại đề chưa đạt"},
    "2027-03-25": {"loai": "duPhong", "ten": "Kiểm lại đề 13, học lại đề chưa đạt"},
    "2027-03-26": {"loai": "duPhong", "ten": "Chỉ ôn flashcard"},
    "2027-03-27": {"loai": "cua", "ten": "Đề ETS cuối 200 câu, 2 giờ"},
    "2027-03-28": {"loai": "cua", "ten": "Cửa 3: nói 5 đề ngẫu nhiên, làm lại bài kiểm tra 20 câu"}
  }
}
```
