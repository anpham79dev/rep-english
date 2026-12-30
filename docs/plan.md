# Plan EnglishGym 4: một năm vừa lên điểm TOEIC, vừa nói được

Bản đầy đủ, 28/12/2026. Dùng từ 4/1/2027 đến 2/1/2028. Điều kiện: một người dùng, 0 đồng mỗi tháng, học trên điện thoại là chính. Web chỉ có chữ: nói, đọc, viết, từ vựng. Nghe luyện ở ngoài. Chỗ nào cần chọn thì đã chọn sẵn và ghi lý do bên cạnh.

**Muốn xem chỗ vui trước** thì mở mục 8 để thấy 12 dạng bài tận mắt, mục 30 để đọc cả truyện, rồi chơi tập 1 ở mục 64 ngay tối nay.

| Phần | Có gì | Mở khi |
| --- | --- | --- |
| [A. Tổng quan](#a-tổng-quan) | Ý chính, mục tiêu, năm chặng của năm | Đọc một lần |
| [B. Cách học](#b-cách-học) | Một tuần, từng buổi theo phút, ngày bận, Tết, nghỉ dài | Trước khi bắt đầu mỗi chặng |
| [C. Tính năng](#c-tính-năng) | 100 dạng bài, truyện Quillport, các phòng nói, đọc, viết, từ vựng, luyện đề, 20 kiểu kiểm tra, 22 công cụ | Lúc làm app, hoặc lúc chán |
| [D. Nội dung cả năm](#d-nội-dung-cả-năm) | Lịch 52 tuần, 52 tập truyện, 8.000 tổ hợp thẻ rút, 120 câu hỏi về bạn, bài ngữ pháp, đề nói, tình huống, âm, câu phỏng vấn | Nạp vào app |
| [E. Hệ thống](#e-hệ-thống) | Dữ liệu, tốc độ, AI, lời dặn, sao lưu, màn hình | Lúc làm app |
| [F. Kỹ thuật](#f-kỹ-thuật) | Kiến trúc, công cụ, cấu trúc thư mục và dữ liệu, cache, hàng đợi, phân trang, gọi AI, an toàn, test, đường chuyển từ code cũ | Trước khi viết code |
| [G. Làm app và kiểm tra](#g-làm-app-và-kiểm-tra) | Thứ tự làm theo tháng, cửa kiểm tra, chỗ có thể sai | Mỗi tháng |

---

# A. Tổng quan

## 1. Ý chính

**Ba ý gộp thành một app:**

1. **Đọc một bài TOEIC, rồi nói và viết bằng chính bài đó.** Một bài học dùng cho cả thi lẫn giao tiếp.
2. **Lỗi thì lặp lại tới khi hết, cách chơi thì đổi liên tục.** Có 100 dạng bài xoay vòng. Ngoài phần làm đề, bốn tuần liền không lặp lại cách chơi nào.
3. **Có một câu chuyện dài cả năm.** Bạn là lập trình viên mới của Quillport, công ty 14 người cho thuê đồ sự kiện. Mỗi tuần một tập, mỗi tập phải làm cho xong một việc bằng tiếng Anh.

**Web lo bốn thứ: nói, đọc, viết, từ vựng.** Ngữ pháp nằm trong cả bốn. **Nghe luyện ở ngoài,** web chỉ nhận kết quả bằng chữ và số. Nhờ vậy web không có file tiếng, không có ảnh, rất nhẹ.

```text
 Đọc một phần đề  ─►  Mổ câu sai  ─►  Nói hoặc viết bằng chính bài đó
        │                  │                       │
        └──────────────────┴──► SỔ LỖI ◄───────────┘ ◄── cụm nghe sót ở ngoài
                                   │
              ┌────────────────────┼────────────────────┐
              ▼                    ▼                    ▼
        Thẻ hôm sau         Dạng bài trị lỗi     Truyện bắt bạn phải
                                                 dùng đúng chỗ đó
```

**Vì sao không thể chỉ luyện đề:** ETS thấy các bài thi nghe, đọc, nói, viết [đo những khả năng khác nhau](https://www.ets.org/research/policy_research_reports/publications/report/2010/itkd.html). Điểm nghe đọc cao không có nghĩa là nói được.

**Vì sao vẫn học chung:** cũng nghiên cứu của ETS, cùng mức nói và viết thì [người nghe đọc tốt hơn sẽ lên nhanh hơn](https://www.ets.org/research/policy_research_reports/publications/chapter/2013/jrob.html).

| Lấy từ đề | Trong web dùng làm gì | Tập được gì khi giao tiếp |
| --- | --- | --- |
| Câu hỏi Part 2, dạng chữ | Hiện câu hỏi, 3 giây phải trả lời to | Phản xạ |
| Lời thoại Part 3, dạng chữ | Đóng vai một người, AI đóng người kia | Đối đáp công việc |
| Bài nói Part 4, dạng chữ | Đọc rồi kể lại trong 1 phút | Tóm ý, báo tin |
| Part 5 | Làm bài, rồi nói 5 câu bằng điểm vừa sai | Ngữ pháp dùng được |
| Part 6 | Làm bài, rồi viết lại đoạn bằng lời mình | Nối câu thành đoạn |
| Part 7 | Làm bài, rồi báo lại hoặc viết trả lời | Email và báo việc |

## 2. Mục tiêu của năm

Học khoảng 7,5 giờ mỗi tuần, gồm cả nghe ở ngoài, chưa tính thẻ. Một trung tâm tiếng Anh ước tính [cần 200 đến 300 giờ để tăng 100 điểm](https://3d-universal.com/blogs/2025/09/toeic-score-study-hours.html). Con số này để tham khảo, mỗi người mỗi khác.

| Mốc | Giờ đã học | TOEIC | Nói | Từ vựng |
| --- | --- | --- | --- | --- |
| 9/1 | 0 | Đề đầu vào, nghe ngoài và đọc trong web | 5 câu hỏi đầu vào | Bài đo 100 từ |
| 28/3 | Khoảng 80 | Tăng 25 đến 40 điểm | Nói về công việc 5 phút, bí không quá 2 chỗ | Thêm 700 cụm |
| 4/7 | Khoảng 185 | Tăng 60 đến 90 điểm | Đối đáp 10 phút ở nấc 2, bí không quá 3 chỗ | Thêm 1.600 cụm |
| 3/10 | Khoảng 280 | Tăng 95 đến 140 điểm | Nấc 3 với tình huống công việc | Thêm 2.400 cụm |
| 20/11, thi thật | Khoảng 330 | Từ gốc 550 thì khoảng 660 đến 715, **mục tiêu 700** | Không để tụt | Thêm 2.800 cụm |
| 2/1/2028 | Khoảng 375 | Giữ bằng 1 đề mỗi hai tuần | Phỏng vấn thử 20 phút với người thật | Thêm 3.200 cụm |

- **Thi thật một lần, khoảng thứ Bảy 20/11/2027.** Lệ phí khoảng 1,3 đến 1,6 triệu nên không thi để thử. Đợt dự phòng là thứ Bảy 18/12.
- **Ngoại lệ:** trường đòi chứng chỉ để tốt nghiệp thì thi cuối tháng 6, hỏi trường ngay tuần này. Khi đó chặng 4 dời lên tháng 5 và 6.
- **Theo IIG,** [bài thi tổ chức các ngày trong tuần và sáng thứ Bảy](https://iigvietnam.com/wp-content/uploads/2025/07/HUONG-DAN-DU-THI-TOEIC-ONLINE.pdf), nên không phải giữ chỗ từ đầu năm. Đăng ký vào cuối tháng 10, sau cửa 4 ở mục 61.
- **750 để cho 2028.** Ghi vào năm nay là tự gây áp lực.

## 3. Năm chặng

| Chặng | Tuần | Ngày | Trọng tâm trong web | Nấc nói | Nghe ở ngoài |
| --- | --- | --- | --- | --- | --- |
| 1. Lấy lại gốc | 1 đến 12 | 4/1 đến 28/3 | Part 5, câu cơ bản, từ nền. Có hai tuần Tết | 1, cuối chặng sang 2 | Part 1, 2 và VOA chậm |
| 2. Đáp kịp | 13 đến 26 | 29/3 đến 4/7 | Part 6, bài đơn Part 7, đối đáp, email | 2 | Part 3, 4 và VOA thường |
| 3. Nói tự do | 27 đến 39 | 5/7 đến 3/10 | Bài đôi và ba Part 7, phỏng vấn, docs | 2 sang 3 | Podcast NASA, video kỹ thuật |
| 4. Ôn thi | 40 đến 46 | 4/10 đến 21/11 | Phần đọc bấm giờ, lỗi cuối cùng | Giữ | Đề nghe 45 phút |
| 5. Dùng thật | 47 đến 52 | 22/11 đến 2/1/2028 | Phỏng vấn thử, viết, nói với người thật | 3 | Tuỳ thích |

**Chia 45 phút trong web theo chặng**

| Chặng | Đọc | Mổ lỗi, ngữ pháp, viết | Nói |
| --- | --- | --- | --- |
| 1 và 2 | 15 | 10 | 20 |
| 3 | 10 | 10 | 25 |
| 4 | 25 | 10 | 10 |
| 5 | 5 | 10 | 30 |

---

# B. Cách học

## 4. Một tuần

| Ngày | Đọc, 15 phút | Mổ lỗi, 10 phút | Nói, 20 phút | Ngoài web, 20 phút |
| --- | --- | --- | --- | --- |
| Thứ Hai | Part 5, 30 câu | Câu sai Part 5, rồi một dạng trị lỗi | Phản xạ hoặc trò đoán, món lạ | Nghe Part 1, 2 |
| Thứ Ba | Part 6, 16 câu | Bài ngữ pháp của tuần | Đề nói của tuần, mỗi tuần một cách kể | Nghe VOA hoặc podcast |
| Thứ Tư | Part 7, bài đơn | Từ khó, rồi một dạng từ vựng | Đối đáp: đóng vai, phiên dịch, thương lượng | Nghe Part 3 |
| Thứ Năm | Part 7 bài đôi, rồi giấy tờ của tập Quillport | **Viết** cho một người trong truyện | Báo lại nội dung vừa đọc | Nghe VOA hoặc podcast |
| Thứ Sáu | Part 5, 30 câu tốc độ nhanh | Sổ lỗi, chữa bằng một dạng khác thứ Hai | Kể lại, thuyết phục, cãi lại, món lạ | Nghe Part 4 |
| Thứ Bảy, 2 giờ | Trọn phần đọc 100 câu, 75 phút | 17 phút | **Tập Quillport của tuần,** 23 phút | |
| Chủ Nhật, 30 phút | Kiểm tra từ của tuần, 8 phút | **Trận cuối tuần,** 15 phút | Kể lại thứ đã nghe tuần này | Xem một video |

- **Phần đọc giữ cố định** vì phải quen đề thật. **Phần mổ lỗi và nói thì đổi cách chơi mỗi tuần** theo bảng xoay ở mục 9.
- **Mỗi ngày:** 45 phút trong web, khoảng 17 phút thẻ lúc rảnh, 20 phút nghe ở ngoài. Tổng khoảng 80 phút.
- **Mỗi tuần khoảng 2 đề đọc.** Muốn làm nhiều hơn thì mở Kho kiểm tra ở mục 27, không giới hạn số lần.
- **Mỗi bốn tuần,** thứ Bảy thi trọn đề: 45 phút nghe bằng sách và file của ETS ở ngoài, 75 phút đọc trong web. Chủ Nhật làm bài đo nói và viết.
- **Chuỗi tính theo tuần:** tuần nào học đủ 4 ngày thì chuỗi dài thêm 1. Mỗi tháng được một tuần nghỉ không đứt chuỗi.

## 5. Từng buổi theo phút

Dạng xoay là một trong bốn dạng, tuần này dạng này, tuần sau dạng khác. Bảng đầy đủ ở mục 9, cách chơi từng dạng ở mục 7. Món lạ là một dạng web bốc bất ngờ.

**Thứ Hai, phản xạ**

| Phút | Làm gì |
| --- | --- |
| 0 đến 12 | Part 5: 30 câu, mỗi câu tối đa 24 giây |
| 12 đến 17 | Xem lời giải từng câu sai, câu nào do luật, câu nào do từ |
| 17 đến 25 | **Dạng xoay:** Chuỗi đổi câu, Tìm kẻ gian, Một chữ đổi nghĩa hoặc Câu trả lời tìm câu hỏi |
| 25 đến 28 | Ôn thẻ bằng miệng |
| 28 đến 37 | **Dạng xoay:** Phản xạ 3 giây, Hai mươi câu hỏi, Cấm nói hoặc Bảng rời |
| 37 đến 42 | Xem 3 lỗi, nói lại |
| 42 đến 45 | **Món lạ** |

**Thứ Ba, ngữ pháp dùng được**

| Phút | Làm gì |
| --- | --- |
| 0 đến 12 | Part 6: 16 câu, xem lại câu sai |
| 12 đến 18 | Bài ngữ pháp của tuần: đoán luật, đọc luật, 5 câu trắc nghiệm |
| 18 đến 25 | **Dạng xoay:** Tự tìm luật, Làm theo lời, Bậc thang câu hoặc Ra đề cho AI |
| 25 đến 35 | Đề nói của tuần, lần một. **Dạng xoay:** Kể hai lần, Kể ngược, Một phút không ngừng hoặc Người nghe khó tính |
| 35 đến 40 | Sửa 3 lỗi |
| 40 đến 45 | Kể lại lần hai, vẫn chuyện đó, ngắn hơn |

**Thứ Tư, đối đáp**

| Phút | Làm gì |
| --- | --- |
| 0 đến 15 | Part 7: 4 bài đơn, bấm giờ 1 phút mỗi câu |
| 15 đến 19 | Tìm câu chứa đáp án, tách câu dài, lưu cụm |
| 19 đến 26 | **Dạng xoay:** Đoán nghĩa từ văn cảnh, Cây họ từ, Túi từ hoặc Cấm từ dễ |
| 26 đến 39 | **Dạng xoay:** Đóng vai, Người phiên dịch, Thương lượng hoặc Rút ba lá. Chơi hai lượt, lượt hai đổi vai hoặc khó hơn |
| 39 đến 45 | Sửa 3 lỗi, nói lại |

**Thứ Năm, giấy tờ và email**

| Phút | Làm gì |
| --- | --- |
| 0 đến 10 | Part 7: một bài đôi hoặc một bài ba |
| 10 đến 18 | Giấy tờ của tập Quillport. **Dạng xoay:** Tìm mâu thuẫn, Vụ án, Sửa bảng theo email hoặc Đọc rồi quyết |
| 18 đến 30 | Viết cho một người trong truyện, sửa ngay. **Dạng xoay:** Email phải được việc, Một ý ba người đọc, Trả lời chat hoặc Báo bug |
| 30 đến 37 | Báo lại: ai gửi, muốn gì, mình làm gì, hạn nào. AI hỏi thêm 2 câu |
| 37 đến 45 | Sửa 3 lỗi, nói lại |

**Thứ Sáu, chữa lỗi và cãi lại**

| Phút | Làm gì |
| --- | --- |
| 0 đến 10 | Part 5: 30 câu, mỗi câu tối đa 20 giây |
| 10 đến 20 | 3 lỗi đứng đầu Sổ lỗi. **Dạng xoay:** Bạn là thầy, Dịch ngược, Đúng bốn lỗi hoặc Nhìn rồi che |
| 20 đến 24 | Đọc một bài Part 4, ghi 5 từ khoá, kể lại trong 1 phút |
| 24 đến 36 | **Dạng xoay:** Năm lần vì sao, Bán món dở, Truyền tin hoặc Đứng về phía sai |
| 36 đến 42 | Sửa 3 lỗi, để lại một lời nhắn 30 giây như đi làm thật |
| 42 đến 45 | **Món lạ** |

**Thứ Bảy, 2 giờ**

| Phút | Làm gì |
| --- | --- |
| 0 đến 75 | Trọn phần đọc, bấm giờ, không dừng |
| 75 đến 92 | Mổ lỗi, xem câu nào ngốn giờ |
| 92 đến 115 | **Tập Quillport của tuần,** làm cho xong một việc |
| 115 đến 120 | Xem Sổ lỗi cả tuần, chọn 3 lỗi mang sang tuần sau |

**Chủ Nhật, 30 phút:** kiểm tra từ, trận cuối tuần (Trùm cuối tuần, Đấu với mình tháng trước, Phòng kín hoặc Sinh tồn), rồi nói 3 phút về thứ hay nhất đã nghe hay xem trong tuần. Cuối buổi xem hậu quả của tập hôm qua.

## 6. Khi không theo được lịch

| Chuyện gì | Làm gì |
| --- | --- |
| Chỉ có 30 phút | 10 phút đọc, 5 phút mổ lỗi, 15 phút nói |
| Ngày bận, còn 15 phút | 5 phút thẻ, 10 phút nói. Không làm đề |
| Còn đúng 5 phút | Thẻ. Vẫn tính là có học |
| Không nói to được | Buổi im lặng: đọc, viết, thẻ gõ chữ và các dạng không cần nói. Phần nói xếp sang hôm sau |
| Lỡ một ngày | Bỏ qua, học đúng thứ của hôm nay |
| Lỡ cả tuần | Tuần sau học lại tuần đó, lịch lùi một tuần. Có 3 tuần đệm trong năm |
| Nghỉ hơn 10 ngày | Ngày đầu chỉ 15 phút, thẻ ôn có trần, ba ngày sau mới về buổi đủ |
| Ốm, mệt | Đọc một bài ngắn đã hiểu, không chấm gì |
| Tết, tuần 5 và 6 | Mỗi ngày 5 phút thẻ. Không đề, không bài mới. Lưu một bản sao trước 4/2 |
| Đi công tác, chỉ có điện thoại | Học như thường, mọi bài đã nằm sẵn trên máy |
| Chán giữa buổi | Bấm Món lạ, chơi tới khi hết giờ. Vẫn tính là có học |
| Chán cả tuần | Đổi thứ Bảy thành một buổi tự chọn: phim, game, bài hát, rồi kể lại cho AI |

Ba tuần đệm nằm ở tuần 19, 33 và 44. Không lỡ gì thì các tuần này dùng để học lại bài yếu nhất.

---

# C. Tính năng

## 7. Kho 100 dạng bài

Học bằng web hay chán vì bài nào cũng một kiểu: đọc câu, chọn hoặc gõ, xem đúng sai. Làm vài trăm câu là quen tay, mắt lướt mà đầu không nghĩ. Kho này theo năm luật:

1. **Có việc phải làm cho xong,** không chỉ có câu phải đúng. Tìm ra ai ăn cái bánh, xin thêm được ba ngày, dựng đúng cái màn hình.
2. **Nói sai thì chuyện đổi theo.** Viết nhầm forty thành fourteen là xe chở tới 14 cái ghế. Không ai mắng, nhưng hôm sau bạn phải gỡ.
3. **Không biết trước hôm nay gặp gì.** Buổi này không giống buổi cùng thứ của tuần trước, thứ Hai và thứ Sáu còn có một món lạ.
4. **Dính tới đời bạn.** Code, bug, bạn bè, đồ ăn, tiền nong, chuyện ở công ty.
5. **Đổi việc cho tay và miệng.** Lúc bấm, lúc xếp, lúc tra hỏi, lúc cãi, lúc dạy lại, lúc ra lệnh.

**Vì sao không chỉ làm trắc nghiệm:** gộp nhiều nghiên cứu lại, học bằng cách làm xong một việc bằng tiếng nước ngoài cho kết quả tốt hơn cách dạy thường. Bản tính đầu ra mức mạnh, [bản tính lại chặt hơn còn mức vừa](https://doi.org/10.1177/13621688221131127). Vì vậy kho này có nhiều dạng phải làm cho xong việc, nhưng vẫn giữ trắc nghiệm kiểu thi.

Cột Chấm: **Máy** là chấm ngay, không cần AI. **Máy rồi AI** là máy so đáp án trước, viết khác đáp án thì AI mới xem.

### Ngữ pháp: 19 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 1 | **Điền khuyết có chọn** | Chọn một trong ba | She (...) here since 2024. works, worked, has worked | Chọn | Máy |
| 2 | **Điền khuyết tự gõ** | Không gợi ý, tự chia động từ | If the test (...) (fail), I'll tell you. | Gõ ngắn | Máy |
| 3 | **Chữ mất nửa** | Cứ hai từ thì một từ mất nửa sau, đoán cho đủ | The mee(...) was mo(...) to Fri(...). | Gõ ngắn | Máy |
| 4 | **Chuỗi đổi câu** | 60 giây, một câu gốc, đổi liên tục theo lệnh | She works here. Hôm qua. Phủ định. Câu hỏi. | Gõ ngắn | Máy |
| 5 | **Bậc thang câu** | Mỗi bậc thêm một ý, câu dài ra mà vẫn đúng | I fixed a bug, rồi thêm bug gì, lúc nào, vì sao | Gõ dài | AI |
| 6 | **Cắt câu** | Câu 14 từ rút còn dưới 9, không mất ý | Due to the fact that it was raining, we made the decision to stay. | Gõ dài | Máy rồi AI |
| 7 | **Nối hai câu** | Hai câu rời, nối bằng từ cho sẵn | The site was down. Nobody complained. Nối bằng although | Gõ dài | Máy rồi AI |
| 8 | **Xếp từ thành câu** | Kéo từ về đúng chỗ | shipped, has, order, been, the | Xếp | Máy |
| 9 | **Tìm kẻ gian** | Năm câu, một câu sai, tìm ra và sửa | He don't know the password. | Chọn | Máy |
| 10 | **Đúng bốn lỗi** | Đoạn văn có đúng 4 lỗi, chạm vào từng lỗi | Chạm thừa một chỗ là mất một mạng | Chạm vào chữ | Máy |
| 11 | **Một chữ đổi nghĩa** | Hai câu gần giống nhau, hỏi chuyện gì đã xảy ra | I stopped to smoke. I stopped smoking. Ai đã bỏ thuốc? | Chọn | Máy |
| 12 | **Dòng thời gian** | Đọc một đoạn, xếp việc nào xảy ra trước | When Sam arrived, the truck had left. | Xếp | Máy |
| 13 | **Tự tìm luật** | Sáu câu đã tô màu, tự viết ra luật rồi so | in 2027, on Monday, at noon | Gõ dài | AI |
| 14 | **Làm theo lời** | Có nút thật trên màn hình, bấm đúng như câu viết | Press every green button except the last one. | Sân khấu | Máy |
| 15 | **Câu trả lời tìm câu hỏi** | Cho câu trả lời, viết ra câu hỏi | I fixed it by clearing the cache. | Gõ ngắn | Máy rồi AI |
| 16 | **Đổi người kể** | Đoạn kể bằng I, viết lại thành he hoặc she | I don't eat breakfast thành He doesn't eat breakfast | Gõ dài | Máy |
| 17 | **Đổi thời** | Chuyện mỗi ngày thành chuyện hôm qua | I take the bus and get off at Main Street. | Gõ dài | Máy |
| 18 | **Thang lịch sự** | Xếp từ cộc lốc tới lịch sự | Send it. Can you send it? Could you possibly send it? | Xếp | Máy |
| 19 | **Ghi chú thành câu** | Vài chữ vắn tắt, viết thành câu đủ | Sam, yesterday, six tables, harbor | Gõ dài | AI |

### Từ vựng: 17 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 20 | **Chọn nghĩa trong câu** | Nghĩa đúng với câu này, không phải nghĩa đầu từ điển | The meeting was called off. hoãn, huỷ hay gọi lại | Chọn | Máy |
| 21 | **Nối từ với nghĩa** | Tám cặp, tính giờ | refund, lease, shift, branch | Nối | Máy |
| 22 | **Nối cặp đôi** | Động từ nào đi với danh từ nào | meet, place, run với deadline, order, test | Nối | Máy |
| 23 | **Thang độ** | Xếp từ yếu tới mạnh | great, okay, outstanding, good | Xếp | Máy |
| 24 | **Kẻ lạc loài** | Bốn từ, một từ lạc, nói vì sao | invoice, receipt, refund, keyboard | Chọn | Máy rồi AI |
| 25 | **Cây họ từ** | Một gốc, điền đúng dạng vào ba câu | decide: make a (...), a (...) moment, act (...) | Gõ ngắn | Máy |
| 26 | **Đoán nghĩa từ văn cảnh** | Từ lạ nằm trong đoạn, đoán trước khi tra | The lease ends in May, so we must renew it or move. | Chọn | Máy |
| 27 | **Định nghĩa ngược** | Đọc nghĩa tiếng Anh, gõ ra từ | the last day you can finish something | Gõ ngắn | Máy |
| 28 | **Ô chữ của tuần** | 12 từ của tuần đan vào nhau | Ngang 3: money you get back | Điền bảng | Máy |
| 29 | **Đoán từ sáu lượt** | Gõ thử, web báo chữ nào đúng chỗ | Chủ đề tuần này: kho hàng | Gõ ngắn | Máy |
| 30 | **Túi từ** | Tám từ của tuần, 5 phút viết một chuyện dùng càng nhiều càng tốt | late, truck, umbrella, sign, borrow | Gõ dài | Máy rồi AI |
| 31 | **Cấm từ dễ** | Viết lại, không được dùng good, very, get, thing | It was a very good thing. | Gõ dài | Máy rồi AI |
| 32 | **Ba giỏ** | 12 từ, tự chia ba giỏ rồi đặt tên giỏ | Không có một đáp án, nói được lý do là được | Nối | AI |
| 33 | **Cặp dễ nhầm** | Hai từ na ná, chọn theo chuyện | Can I (...) your charger? borrow, lend | Chọn | Máy |
| 34 | **Từ của tôi** | Viết một câu thật về đời bạn với từ mới | reliable: nghĩ tới một người bạn biết | Gõ dài | AI |
| 35 | **Từ hai đời** | Một từ, nghĩa văn phòng và nghĩa trong code | We opened a new branch in Hue. | Chọn | Máy |
| 36 | **Câu cửa miệng** | Câu người ta hay nói ở công ty, đoán ý | We're on the same page. | Chọn | Máy |

### Đọc: 18 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 37 | **Câu hỏi kiểu thi** | Part 5, 6, 7 đúng như đề | Kho 19.000 câu | Chọn | Máy |
| 38 | **Tô bằng chứng** | Chọn đáp án xong phải chạm vào câu chứng minh | Đúng đáp án mà sai bằng chứng thì tính nửa điểm | Chạm vào chữ | Máy |
| 39 | **Tìm mâu thuẫn** | Hai văn bản lệch nhau ba chỗ | Email ghi forty chairs, hoá đơn ghi 14 | Chạm vào chữ | Máy |
| 40 | **Vụ án** | Năm mẩu giấy tờ, bốn nghi phạm, một người làm được | Ai ăn cái bánh của khách? | Chọn | Máy |
| 41 | **Ai viết câu này** | Sáu câu, ba đồng nghiệp, đoán theo giọng | Fine. Ship it. Là Owen hay Maya? | Nối | Máy |
| 42 | **Ghép email vỡ** | Sáu dòng bị xáo, xếp lại thành email | However, the second box was empty. | Xếp | Máy |
| 43 | **Đặt tên đoạn** | Tiêu đề tối đa 5 từ cho mỗi đoạn | Delivery delays this week | Gõ ngắn | AI |
| 44 | **Săn thông tin** | Năm chi tiết trong bài 400 từ, đua với đồng hồ | Giá, hạn chót, số phòng, tên người, giờ mở cửa | Chạm vào chữ | Máy |
| 45 | **Đọc rồi quyết** | Ba lựa chọn, một ngân sách, một điều kiện khó | Khách sạn nào hợp cho 6 người, một người đi xe lăn | Chọn | Máy rồi AI |
| 46 | **Đoán trước khi đọc** | Đọc tiêu đề, đoán ba ý, đọc xong xem trúng mấy | Office move: what you need to know | Gõ dài | AI |
| 47 | **Đọc yêu cầu chọn code** | Đọc yêu cầu, chọn đoạn code làm đúng | Show active users only, newest first. | Chọn | Máy |
| 48 | **Đọc changelog** | Đọc ghi chú phiên bản, nói mình phải làm gì | This version drops support for Node 20. | Chọn | Máy |
| 49 | **Câu kế tiếp** | Đoạn chat dừng giữa chừng, đoán câu sau | The printer is broken again. Rồi sao nữa? | Chọn | Máy |
| 50 | **Đúng sai không nói** | Câu này đúng, sai, hay bài không hề nhắc | All staff get free parking. | Chọn | Máy |
| 51 | **Sửa bảng theo email** | Đọc email, sửa lịch đúng như người ta viết | Move the demo to 3 and cancel lunch. | Điền bảng | Máy |
| 52 | **Chữ chạy mất** | Chữ biến mất theo nhịp, rồi hỏi ba câu | Từ 120 lên 200 từ mỗi phút | Chọn | Máy |
| 53 | **Điền đoạn** | Đoạn văn mất 10 từ | Có hoặc không có danh sách từ để chọn | Gõ ngắn | Máy |
| 54 | **Truyện rẽ nhánh** | Đọc tới ngã ba thì phải chọn, bốn cái kết | Open the door, or call Sam? | Chọn | Máy |

### Viết: 16 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 55 | **Hỏi Anh gõ Anh** | Đọc câu hỏi, gõ hai câu trở lên | What did you do yesterday? | Gõ dài | AI |
| 56 | **Hỏi Việt đáp Anh** | Câu hỏi tiếng Việt, tự nghĩ câu trả lời tiếng Anh | Hôm qua bạn làm gì? | Gõ dài | AI |
| 57 | **Việt sang Anh** | Dịch một câu, có sẵn nhiều đáp án đúng | Tôi đang kẹt ở cái bug này. | Gõ ngắn | Máy rồi AI |
| 58 | **Dịch ngược** | Hôm nay đọc bản Anh, mai chỉ còn bản Việt, viết lại rồi so với gốc | I can hold two for you if you let me know by noon. | Gõ dài | Máy rồi AI |
| 59 | **Nhìn rồi che** | Đọc 30 giây, chữ biến mất, viết lại | Đoạn 40 từ, web so từng chữ với bản gốc | Gõ dài | Máy |
| 60 | **Trả lời chat** | Đồng nghiệp nhắn, gõ trả lời như chat thật | Quick question, is the login fix live? | Chat | AI |
| 61 | **Viết tiếp câu** | Một đầu câu, năm cái kết khác nhau | I was late because (...) | Gõ dài | AI |
| 62 | **Một ý ba người đọc** | Cùng một tin, viết cho sếp, cho bạn, cho khách đang giận | Hàng sẽ trễ hai ngày | Gõ dài | AI |
| 63 | **Email phải được việc** | Xin một điều, tối đa ba email, khách có quyền từ chối | Xin Mrs. Hale lùi ba ngày | Chat | AI |
| 64 | **Commit và pull request** | Nhìn đoạn sửa, viết commit dưới 50 ký tự và ba dòng mô tả | Fix double charge on checkout | Gõ dài | Máy rồi AI |
| 65 | **Giải thích code** | Sáu dòng code, hai câu tiếng Anh | It removes duplicates and sorts by date. | Gõ dài | AI |
| 66 | **Báo bug** | Viết các bước, AI làm theo đúng từng chữ xem có ra bug không | Thiếu một bước là không ra | Gõ dài | AI |
| 67 | **Trói tay** | Viết với một luật khó chịu | Mỗi câu tối đa 8 từ, cấm dùng is | Gõ dài | Máy rồi AI |
| 68 | **Viết nối** | Bạn một câu, AI một câu, mỗi lượt nhét một từ bốc được | Từ của lượt này: elevator | Chat | AI |
| 69 | **Nói cách khác** | Một câu, viết lại hai kiểu | The meeting was canceled because of the rain. | Gõ dài | AI |
| 70 | **Thư cho mình** | Viết hôm nay, 90 ngày sau mở ra tự sửa lỗi cũ | Dear me in April | Gõ dài | AI |

### Nói: 22 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 71 | **Phản xạ 3 giây** | Câu hỏi bật ra, 3 giây phải mở miệng | Do you usually work late? | Nói | Máy rồi AI |
| 72 | **Một phút không ngừng** | Đếm số từ và chỗ im dài nhất | Im quá 3 giây là đứt chuỗi | Nói | Máy |
| 73 | **Kể hai lần** | Hai phút, rồi vẫn chuyện đó trong một phút | Một bug khó đã sửa | Nói | Máy rồi AI |
| 74 | **Đóng vai** | Vào vai một người trong lời thoại Part 3 | Bạn là người đi thuê văn phòng | Nói | AI |
| 75 | **Cấm nói** | Tả một từ mà không nói bốn từ cấm, AI đoán | database, cấm data, store, table, SQL | Nói | AI |
| 76 | **Hai mươi câu hỏi** | AI giấu một thứ, bạn hỏi yes no tới khi ra | Does it need electricity? | Nói | AI |
| 77 | **Rút ba lá** | Vai, chỗ, rắc rối, nói ngay một phút | a taxi driver, in a server room, the door won't open | Nói | AI |
| 78 | **Hai thật một dối** | Kể ba chuyện về mình, AI tra hỏi rồi đoán | I won a hackathon. I can drive a truck. | Nói | AI |
| 79 | **Người phiên dịch** | Một bên nói tiếng Việt, một bên nói tiếng Anh, bạn đứng giữa | Dịch sai ngày là hai bên cãi nhau thật | Nói | AI |
| 80 | **Thương lượng** | Có mức giấu kín, được bao nhiêu là điểm | Cần 5 ngày, khách mở lời 1 ngày | Nói | AI |
| 81 | **Năm lần vì sao** | AI chỉ hỏi Why, trả lời tới gốc | Why was the site slow? | Nói | AI |
| 82 | **Bán món dở** | Bán thứ không ai muốn mua cho khách khó tính | Cái ô có một lỗ thủng | Nói | AI |
| 83 | **Bảng rời** | Mỗi bên giữ nửa bảng, hỏi nhau cho đủ | What time does truck 2 leave? | Nói | Máy rồi AI |
| 84 | **Người nghe khó tính** | Nói thiếu ai, khi nào, ở đâu là bị hỏi lại | He sent it. Who? Sent what? | Nói | AI |
| 85 | **Ra lệnh dựng màn hình** | Nói tiếng Anh, giao diện đổi theo đúng từng chữ | Put a green button under the search box. | Sân khấu | Máy rồi AI |
| 86 | **Phỏng vấn ngược** | Bạn là người tuyển, ứng viên nói dối một chỗ | What did you do between 2023 and 2025? | Nói | AI |
| 87 | **Đứng về phía sai** | Cãi cho một câu vô lý | Meetings should be longer. | Nói | AI |
| 88 | **Báo tiến độ từ việc thật** | Ba gạch đầu dòng tiếng Việt, không ghi tên khách, thành một phút nói | Sửa lỗi đăng nhập, chờ review, mai viết test | Nói | AI |
| 89 | **Truyền tin** | Đọc 15 giây, chữ mất, báo lại cho người khác | Web chỉ ra chi tiết nào rơi mất | Nói | Máy rồi AI |
| 90 | **Đồng nghiệp từng chữ** | Chỉ cách làm, AI làm y như lời, thiếu bước là hỏng | How to reset a password | Nói | AI |
| 91 | **Kể ngược** | Kể từ kết cục về lúc bắt đầu | The cake was gone. Before that... | Nói | AI |
| 92 | **60 giây một chủ đề** | Bật ra càng nhiều cụm càng tốt | Chủ đề: giao hàng | Nói | Máy |

### Dạy, đấu, ghép: 8 dạng

| Số | Dạng | Chơi thế nào | Ví dụ | Khung | Chấm |
| --- | --- | --- | --- | --- | --- |
| 93 | **Bạn là thầy** | Leo viết sai đúng những lỗi của bạn, bạn sửa và giảng lại | We didn't saw any customers. | Chạm vào chữ | Máy rồi AI |
| 94 | **Đặt cược** | Trước khi xem đáp án, đặt 1, 2 hoặc 3 điểm | Đặt 1 mà đúng thì vẫn vào Sổ lỗi | Chọn | Máy |
| 95 | **Trùm cuối tuần** | 10 câu liền về 3 lỗi của tuần, sai một câu trùm hồi hai câu | he/she thêm s còn 4 máu | Chọn | Máy |
| 96 | **Đấu với mình tháng trước** | Cùng một bộ câu, hai thanh chạy song song | Bạn của tháng 3 đang dẫn 2 câu | Chọn | Máy |
| 97 | **Phòng kín** | Năm ổ khoá, năm dạng khác nhau, một câu chuyện | Mã số là số lỗi trong tờ giấy thứ hai | Điền bảng | Máy |
| 98 | **Ra đề cho AI** | Bạn soạn một câu Part 5 về lỗi của mình, AI làm rồi chấm câu hỏi của bạn | Viết được đáp án bẫy là đã hiểu luật | Gõ dài | AI |
| 99 | **Sinh tồn** | Câu khó dần, sai ba câu là dừng | Kỷ lục tháng này: 41 câu | Chọn | Máy |
| 100 | **Toà án** | Hai đáp án đều có vẻ đúng, bạn cãi một bên, AI cãi bên kia | has been hay was | Chat | AI |

### 100 dạng nhưng chỉ phải làm 10 khung

Không viết 100 màn hình. Chỉ viết 10 khung tương tác và 5 cách chấm, mỗi dạng là một dòng mô tả ghép hai thứ đó lại.

| Khung | Bạn làm gì | Số dạng dùng |
| --- | --- | --- |
| Chọn | Bấm một đáp án | 22 |
| Gõ ngắn | Gõ một từ, một cụm | 10 |
| Gõ dài | Gõ một câu tới một đoạn | 24 |
| Xếp | Kéo từ hay dòng về đúng chỗ | 5 |
| Nối | Ghép hai cột, chia giỏ | 4 |
| Chạm vào chữ | Chạm vào từ hay câu ngay trong bài | 5 |
| Điền bảng | Sửa bảng, ô chữ, ổ khoá | 3 |
| Chat | Nhắn qua lại | 4 |
| Nói | Nói, web chép thành chữ | 21 |
| Sân khấu | Nút và khối thật trên màn hình, đổi theo lời | 2 |

| Cách chấm | Dùng khi | Cần AI |
| --- | --- | --- |
| So đáp án | Có một hay vài đáp án đúng, viết hoa hay viết tắt đều tính | Không |
| Luật máy | Đếm từ, từ cấm, số giây, đúng nút | Không |
| So bản gốc | Viết lại từ trí nhớ, đọc rồi che | Không |
| AI chấm theo đề | Câu trả lời tự do | Có |
| Việc có xong không | Khách có đồng ý không, đoán ra từ chưa, bug có hiện không | Tuỳ dạng |

Một bài cất trong máy chỉ là vài dòng chữ như dưới đây. Thêm dạng mới là thêm dữ liệu, không thêm màn hình:

```json
{
  "type": "chain-transform",
  "frame": "type-short",
  "grade": "match",
  "point": "past-simple",
  "seconds": 60,
  "start": "Sam drives the truck.",
  "steps": [
    { "ask": "Hôm qua", "answers": ["Sam drove the truck yesterday.", "Sam drove the truck."] },
    { "ask": "Phủ định", "answers": ["Sam didn't drive the truck.", "Sam did not drive the truck."] },
    { "ask": "Câu hỏi", "answers": ["Did Sam drive the truck?"] }
  ]
}
```

### Web giữ luật chơi, AI chỉ viết lời

AI hay quên luật khi chơi lâu: lỡ miệng lộ đáp án, tự đổi con số, dễ dãi dần. Nên đáp án của Hai mươi câu hỏi, mức giấu kín của Thương lượng, ai biết gì trong Vụ án, số lượt còn lại đều do web giữ. Mỗi lượt web chỉ đưa cho AI đúng phần nó được biết và mức nhượng tối đa của lượt đó. Lúc chơi tạm bằng Gemini thì chấp nhận nó có thể lỡ miệng.

### Một bài đọc đẻ ra tám bài tập

Có một email 120 từ là máy tự cắt ra được tám dạng, không cần AI: Chữ mất nửa, Điền đoạn, Xếp từ thành câu, Ghép email vỡ, Nhìn rồi che, Chữ chạy mất, Tô bằng chứng và Câu hỏi kiểu thi có sẵn trong đề. Vì vậy kho càng nhiều chữ thì bài càng nhiều, không phải soạn thêm.

**Xong khi:** thêm một dạng mới mà không phải viết màn hình mới, và tắt mạng vẫn chơi được đủ 46 dạng máy tự chấm.

## 8. Mười hai dạng hay nhất, xem tận mắt

### 1. Vụ án

```text
Maya, 1:30 p.m.      The cake for Mrs. Hale is gone. The box is empty. Who ate it?
Priya, 1:35 p.m.     It was in the fridge at noon. I saw it on my way out.
Team calendar        Priya, 12:00 to 1:30, lunch with the printers, Harbor Street.
Delivery log         Sam: left 11:30, returned 2:10, six tables.
Email to Owen        Thank you for your time today. That was a long call, from 11:50 to 1:40!
Team chat, 12:52     Leo: Does anyone have a clean fork?
```

Bốn nghi phạm: Priya, Sam, Owen, Leo. Chỉ ra thủ phạm, chạm vào câu gỡ tội cho ba người kia, rồi hỏi thủ phạm ba câu ở thì quá khứ. Đáp án là Leo: ba người kia đều vắng hoặc đang bận từ trưa tới 1 giờ rưỡi, còn Leo tìm cái nĩa lúc 12:52.

Tập được: đọc ghép nhiều văn bản như bài ba của Part 7, giờ giấc, đặt câu hỏi quá khứ.

### 2. Ra lệnh dựng màn hình

```text
Cần dựng                  Bạn nói
┌─────────────────────┐   Put the title at the top.
│ Rent a tent         │   Add a search box under the title.
│ [ Search          ] │   Put a green button at the bottom. It says Pay.
│                     │   Add a red button on the left of the green one. It says Cancel.
│ [Cancel]   [Pay]    │
└─────────────────────┘
```

Màn hình làm **đúng từng chữ bạn nói.** Nói "on the title" thay cho "under the title" thì ô tìm kiếm đè lên tiêu đề thật. Giới từ, a và the, there is tự dính vào đầu vì sai là thấy ngay.

### 3. Làm theo lời

```text
[ blue ]  [ green ]  [ red ]  [ green ]  [ yellow ]  [ green ]

Press the second button from the left. Then press every green button except the last one.
Do not press any button twice.
```

Đáp án: nút 2, rồi nút 4. Không có A, B, C, D để đoán. Bài khó dần bằng unless, before, both, neither, the one next to.

### 4. Thương lượng

```text
Bạn cần: 5 ngày.   Mrs. Hale mở lời: 1 ngày.   Mức giấu kín: 4 ngày.

Bạn         I need five days.
Mrs. Hale   One day is already generous.                              Vẫn 1 ngày
Bạn         Two of our trucks broke down, so we can't load everything by tomorrow.
Mrs. Hale   I see. Two days, then.                                    2 ngày, vì có lý do
Bạn         If you give us four days, we'll set up the stage for free.
Mrs. Hale   Four days. Not an hour more.                              4 ngày, vì có qua có lại
```

Điểm là số ngày xin được. Năn nỉ hay lặp lại thì không nhích. Cộc lốc thì lùi.

### 5. Cấm nói

Tả **database** mà không được nói data, store, table, SQL. Bạn nói: "It's the place where an app keeps everything it needs to remember." AI đoán: "A database?" Mất 1 câu, kỷ lục.

Đây là kĩ năng cứu nguy quan trọng nhất khi giao tiếp: quên từ thì tả vòng, không đứng hình.

### 6. Bảng rời

| Xe | Giờ đi | Nơi tới | Người lái |
| --- | --- | --- | --- |
| 1 | 7:30 | (...) | Sam |
| 2 | (...) | Riverside Hall | (...) |
| 3 | 9:15 | (...) | (...) |

Sam giữ phần còn lại. Bạn phải hỏi: "What time does truck 2 leave?", "Who's driving truck 3?" Hỏi sai thì được câu trả lời cho đúng câu bạn đã hỏi, không phải câu bạn định hỏi.

### 7. Người phiên dịch

```text
Sếp      Nói với họ là tuần sau mình mới giao được, vì kho đang kiểm hàng.
Bạn      We can't deliver until next week, because the warehouse is counting the stock.
Khách    Next week is fine, as long as the chairs arrive before Thursday.
Bạn      Tuần sau được, miễn là ghế tới trước thứ Năm.
```

Dịch nhầm thành "trước thứ Ba" thì sếp từ chối luôn, và bạn phải gỡ.

### 8. Chuỗi đổi câu

```text
Sam drives the truck.
Hôm qua              Sam drove the truck.
Phủ định             Sam didn't drive the truck.
Câu hỏi              Did Sam drive the truck?
Hỏi ai               Who drove the truck?
Ngay lúc này         Sam is driving the truck.
Vẫn chưa             Sam hasn't driven the truck yet.
Xe là chủ ngữ        The truck was driven by Sam.
```

60 giây, càng nhiều càng tốt. Đây là chỗ luật biến thành phản xạ.

### 9. Bạn là thầy

```text
Leo   Yesterday I go to the warehouse with Sam. He drive very fast. We didn't saw any customers.
Bạn   went, drove, didn't see
Leo   Thanks! Why is it "didn't see" and not "didn't saw"?
```

Leo chỉ mắc đúng những lỗi đang đứng đầu Sổ lỗi của bạn. Giảng trúng hai lần thì Leo hết lỗi đó, và thường bạn cũng hết.

### 10. Một chữ đổi nghĩa

| Hai câu | Hỏi | Đáp |
| --- | --- | --- |
| I worked here for two years. I've worked here for two years. | Ai còn đang làm? | Câu hai |
| When I arrived, she left. When I arrived, she had left. | Lần nào hai người gặp nhau? | Câu một |
| I stopped to smoke. I stopped smoking. | Ai đã bỏ thuốc? | Câu hai |
| Finish it by Friday. Work on it until Friday. | Xong sớm thì câu nào cho nghỉ? | Câu một |
| He used to drive a truck. He's used to driving a truck. | Ai giờ không lái nữa? | Câu một |
| Few people came. A few people came. | Câu nào nghe buồn? | Câu một |

Hỏi chuyện gì đã xảy ra, không hỏi tên thì.

### 11. Email phải được việc

| Bạn viết | Mrs. Hale trả lời |
| --- | --- |
| The tents are late. Please wait. Thanks. | Wait for how long? My guests arrive on Saturday. |
| I'm sorry, the tents will arrive on Thursday instead of Tuesday because the road is closed. That still leaves one full day before your event. We'll set them up at no extra cost. Is Thursday morning all right? | Thursday morning is fine. Thank you for telling me early. |

Tối đa ba email. Được việc nhờ bốn thứ: lý do, ngày mới, bù lại gì, câu hỏi chốt.

### 12. Dịch ngược

| | |
| --- | --- |
| Hôm nay đọc | We're out of small tents, but a delivery is coming on Tuesday. I can hold two for you if you let me know by noon. |
| Mai chỉ thấy | Bên mình hết lều nhỏ rồi, nhưng thứ Ba có chuyến hàng về. Mình giữ cho bạn hai cái được, nếu bạn báo trước 12 giờ trưa. |
| Bạn viết | We don't have small tent, but Tuesday has a delivery. I can keep two for you if you tell me before 12. |
| **Sai** | small tent thiếu s |
| **Hiểu được nhưng lạ** | Tuesday has a delivery. Người ta nói a delivery is coming on Tuesday |
| **Đúng, có cách gọn hơn** | before 12. Bản gốc dùng by noon |

Web chia ba mức như vậy, nên bạn không phải tự đoán câu mình viết có đúng không.

## 9. Bộ trộn, để không buổi nào giống buổi nào

**Cái lặp lại là lỗi và cụm từ. Cái thay đổi là cách chơi.** Bỏ một trong hai là hỏng: chỉ lặp thì chán, chỉ đổi thì không nhớ.

- **Trộn thì lúc tập thấy sai nhiều hơn, nhưng nhớ lâu hơn.** Trong [bốn thí nghiệm về chia động từ tiếng Tây Ban Nha và tiếng Pháp](https://sc-pan.github.io/pdf/PRKL_2024.pdf), nhóm học trộn hai thì làm kém hơn lúc luyện, nhưng một tuần sau kiểm tra lại thì hơn nhóm học từng thì một. Đừng hoảng khi buổi trộn điểm thấp.
- **Riêng lúc kể chuyện phải nói lại đúng chuyện đó.** Một [nghiên cứu về luyện nói trôi chảy](https://www.lrdc.pitt.edu/perfettilab/pubpdfs/de%20Jong%20Language%20Learning.pdf) thấy nhóm nói lại cùng đề giữ được tiến bộ, nhóm mỗi lần một đề khác thì không. Nên thứ Ba tuần nào cũng có lần kể thứ hai, dù cách kể có đổi.

### Tám quy tắc

1. **Bảng xoay bên dưới là khung.** Mỗi tuần web được đổi tối đa 3 trong 11 ô, khi có dạng trị lỗi đang có tốt hơn, hoặc bạn hay bỏ qua dạng đó.
2. **Chơi gì cũng nạp lỗi của bạn vào.** Trong mỗi dạng, 6 phần nội dung lấy từ Sổ lỗi và thẻ sắp quên, 3 phần từ bài của tuần, 1 phần mới toanh.
3. **Chơi xong một dạng thì dạng đó nghỉ ít nhất 10 ngày,** trừ câu hỏi kiểu thi và thẻ. Nhờ vậy một lỗi luôn được gặp lại bằng cách khác.
4. **Web học gu của bạn.** Mỗi dạng có nút thích và bỏ qua. Bỏ qua ba lần thì dạng đó ra ít hẳn.
5. **Nhưng không cho trốn.** Tuần nào cũng có ít nhất hai dạng nói và một dạng viết, bỏ qua bao nhiêu lần cũng vậy.
6. **Web đo dạng nào hợp với bạn.** Chơi dạng này để trị lỗi kia, tuần sau lỗi đó còn mấy lần. Đủ 8 lượt mới kết luận, dạng nào trị tốt thì ra nhiều hơn.
7. **Hết hạn mức AI hay mất mạng** thì chỉ bốc trong 46 dạng máy tự chấm. Không buổi nào bị huỷ.
8. **Dạng mới mở theo đợt,** tháng 2 có 20 dạng, tới cuối tháng 8 mới đủ 100, bảng ở mục 60. Dạng vừa mở được ưu tiên hai tuần đầu, nên tháng nào cũng có thứ mới.

### Bảng xoay bốn tuần

Đếm tuần học, bỏ qua Tết: tuần học thứ 1, 5, 9 là tuần A, cứ vậy xoay tiếp. Bốn tuần đi qua 44 dạng, không dạng nào lặp. 56 dạng còn lại ra ở món lạ, tập truyện và lúc trị lỗi.

| Chỗ trong tuần | Tuần A | Tuần B | Tuần C | Tuần D |
| --- | --- | --- | --- | --- |
| Thứ Hai, mổ lỗi | Chuỗi đổi câu | Tìm kẻ gian | Một chữ đổi nghĩa | Câu trả lời tìm câu hỏi |
| Thứ Hai, nói | Phản xạ 3 giây | Hai mươi câu hỏi | Cấm nói | Bảng rời |
| Thứ Ba, ngữ pháp | Tự tìm luật | Làm theo lời | Bậc thang câu | Ra đề cho AI |
| Thứ Ba, kể | Kể hai lần | Kể ngược | Một phút không ngừng | Người nghe khó tính |
| Thứ Tư, từ vựng | Đoán nghĩa từ văn cảnh | Cây họ từ | Túi từ | Cấm từ dễ |
| Thứ Tư, nói | Đóng vai | Người phiên dịch | Thương lượng | Rút ba lá |
| Thứ Năm, đọc thêm | Tìm mâu thuẫn | Vụ án | Sửa bảng theo email | Đọc rồi quyết |
| Thứ Năm, viết | Email phải được việc | Một ý ba người đọc | Trả lời chat | Báo bug |
| Thứ Sáu, trị lỗi | Bạn là thầy | Dịch ngược | Đúng bốn lỗi | Nhìn rồi che |
| Thứ Sáu, nói | Năm lần vì sao | Bán món dở | Truyền tin | Đứng về phía sai |
| Chủ Nhật, trận cuối tuần | Trùm cuối tuần | Đấu với mình tháng trước | Phòng kín | Sinh tồn |

Dạng chưa làm xong trong app thì thay bằng dạng cùng nhóm đã có, hoặc chơi bằng Gemini theo mục 64.

### Một lỗi, bảy cách trị

Ví dụ một tuần C mà lỗi nặng nhất là quên s sau he, she. Thay vì làm 70 câu điền s, bạn gặp nó bảy lần, mỗi ngày một kiểu:

| Ngày | Dạng | Lỗi đó ló ra ở đâu |
| --- | --- | --- |
| Thứ Hai | Một chữ đổi nghĩa | He works here. He's working here this week. Ai là nhân viên chính thức? |
| Thứ Ba | Bậc thang câu | Sam drives, rồi thêm lái gì, đi đâu, mấy giờ, vì sao |
| Thứ Tư | Túi từ | Viết một ngày của Sam bằng 8 từ của tuần: he loads, he forgets, he sings |
| Thứ Năm | Sửa bảng theo email | Priya starts at 8 on Monday. Leo doesn't work on Friday. Sửa lịch cho đúng |
| Thứ Sáu | Đúng bốn lỗi | Đoạn tả Owen có bốn động từ rơi mất s, chạm vào từng cái |
| Thứ Bảy | Truyền tin | Trong tập Quillport, Priya nói một hơi, bạn báo lại cho Sam: she needs, she wants, she doesn't know |
| Chủ Nhật | Phòng kín | Mã của ổ khoá cuối là số chữ s bị rơi trong tờ giấy của Leo |

### Món lạ

Ba phút cuối buổi thứ Hai và thứ Sáu, hoặc bất cứ lúc nào chán. Bấm một nút, web bốc một dạng bạn lâu chưa gặp với chủ đề ngẫu nhiên. Không thích thì rút lại, tối đa hai lần.

**Xong khi:** chạy thử 8 tuần liền, không có hai buổi nào giống hệt nhau và tuần nào cũng đủ hai dạng nói.

## 10. Quillport, câu chuyện dài cả năm

**Bạn là lập trình viên web mới của Quillport,** công ty 14 người chuyên cho thuê ghế, sân khấu, đèn, lều cho sự kiện. Mỗi tuần một tập, 52 tuần, 5 mùa. Danh sách đầy đủ ở mục 30.

**Vì sao chọn công ty cho thuê đồ sự kiện:** một chỗ làm như vậy đụng tới gần hết chủ đề của TOEIC, từ kho hàng, hoá đơn, khách sạn, hợp đồng, bảo trì tới tuyển dụng. Giấy tờ trong truyện là email, lịch, hoá đơn, thông báo, đúng loại văn bản của Part 6 và 7. Đọc truyện là đang luyện thi.

### Một tập trong tuần

| Khi nào | Có gì | Mất |
| --- | --- | --- |
| Thứ Hai | Bốn tin nhắn mở màn, AI viết sẵn ngay khi hết tập trước | 1 phút |
| Thứ Năm | Giấy tờ của tập, dùng làm bài đọc, rồi viết trả lời một người | 27 phút, nằm trong buổi thứ Năm |
| Thứ Bảy | Cảnh chính, bạn phải làm cho xong một việc | 23 phút |
| Chủ Nhật | Hậu quả: ai vui, ai giận, tuần sau đổi gì | 1 phút |

### Bảy người

| Ai | Làm gì | Tính nết | Cách nói | Luyện cho bạn |
| --- | --- | --- | --- | --- |
| Maya | Trưởng nhóm | Ấm áp, hỏi tới cùng | Câu ngắn, rõ, hay hỏi why | Nêu lý do, báo tiến độ |
| Owen | Lập trình viên lâu năm | Ít lời, giấu một chuyện | Cụt, khô, mỉa nhẹ | Viết chính xác, không đồng ý mà vẫn lịch sự |
| Priya | Quản lý sản phẩm | Nhanh, đổi ý liên tục | Ba việc trong một hơi | Hỏi cho rõ, chốt lại |
| Sam | Kho và xe | Vui, lúc nào cũng đói | Toàn số, giờ và chỗ | Số, giờ, nơi chốn |
| Mrs. Hale | Khách lớn nhất | Lịch sự, khó hài lòng | Câu dài, trang trọng | Xin lỗi, thương lượng, email |
| Leo | Thực tập sinh, cũng đang học tiếng Anh | Hăng hái, hấp tấp | Sai đúng những lỗi của bạn | Dạy lại |
| Mr. Pike | Người của Norvane | Thân thiện quá mức | Câu nào cũng có ẩn ý | Đọc ý ngầm, phỏng vấn |

### Truyện nhớ và phản ứng

- **Mỗi tập để lại năm dòng nhớ:** bạn hứa gì, trễ gì, giúp ai. Hứa thứ Sáu mà không làm thì thứ Hai Maya nhắc. Web giữ hết, mỗi tập đưa cho AI năm dòng mới nhất, ba lần chọn lớn và những lời hứa còn nợ.
- **Không có thua.** Xin không được ba ngày thì tập sau phải dựng sân khấu trong đêm, khó hơn và buồn cười hơn.
- **Không ai dừng lại để sửa tiếng Anh.** Viết khó hiểu thì người ta hiểu nhầm, như ngoài đời. Lỗi xem sau khi hết cảnh.
- **Ba lần chọn lớn** ở tuần 12, 26 và 39 quyết định cái kết ở tuần 52.
- **Không phải viết sẵn mọi nhánh.** Bảng ở mục 30 là khung. Xưởng soạn giấy tờ của tập trước một tháng, còn lời thoại thì AI viết ngay lúc chơi, dựa trên những dòng nhớ đó.
- **Mất mạng** thì tập nào cũng có bản chọn đáp án để chơi tiếp.
- **Tin nhắn chen ngang:** mỗi tuần một lần, đang làm bài thì một người ở Quillport nhắn hỏi gấp, có 60 giây để gõ trả lời. Không báo trước là lúc nào.
- **Tháng 1 và 2** chơi trong app Gemini bằng lời dặn số 13 ở mục 42. Từ tháng 3 truyện chạy ngay trong phòng nói của web.
- **Không thích truyện** thì tắt, thứ Bảy trở về tình huống rời ở mục 34.

### Bốn ngày lạ trong năm

| Ngày | Chuyện gì |
| --- | --- |
| Thứ Năm 1/4 | Cá tháng Tư. Bốn tin nhắn, một tin bịa. Hỏi sao cho người bịa tự lộ |
| Thứ Ba 1/6 | Cả buổi chỉ được dùng từ mà trẻ em cũng biết, kể cả khi giải thích code |
| Chủ Nhật 31/10 | Đèn kho tự bật lúc nửa đêm. Một vụ án ngắn, đọc 10 phút |
| Thứ Sáu 24/12 | Quà không ghi tên. Đọc bảy tấm thiệp, đoán ai tặng ai |

**Xong khi:** chơi được trọn mùa 1, và một lời hứa ở tập 3 được nhắc lại ở tập sau.

## 11. Phòng nói

### Ba nấc

| Nấc | App giúp gì | Lên nấc khi |
| --- | --- | --- |
| 1. Có mẫu | Biết trước câu hỏi, có khung câu để điền. Trả lời từng câu, muốn nghĩ bao lâu cũng được | 3 buổi liền bí không quá 2 chỗ trong 5 phút |
| 2. Có gợi ý | Chỉ còn 3 từ khoá. AI hỏi thêm câu bất ngờ | Như trên |
| 3. Tự do | Không gợi ý. 3 giây phải mở miệng, AI hỏi vặn theo câu trả lời | Giữ ở đây, tăng độ khó tình huống |

- Hai buổi liền bí trên 6 chỗ thì tự lùi một nấc.
- **Mỗi loại tình huống có nấc riêng.** Đóng vai Part 3 có thể ở nấc 2 khi phỏng vấn vẫn ở nấc 1.
- Tự đổi nấc bằng tay được, app chỉ gợi ý.

### Muốn luyện gì thì chơi gì

22 dạng nói nằm ở mục 7, chia theo thứ chúng tập cho bạn:

| Muốn | Chơi |
| --- | --- |
| Mở miệng nhanh | Phản xạ 3 giây, Một phút không ngừng, 60 giây một chủ đề |
| Kể cho gọn | Kể hai lần, Kể ngược, Truyền tin, Báo tiến độ từ việc thật |
| Hỏi cho đúng | Hai mươi câu hỏi, Bảng rời, Phỏng vấn ngược |
| Ứng biến | Đóng vai, Rút ba lá, Người nghe khó tính, Hai thật một dối |
| Thuyết phục | Thương lượng, Bán món dở, Đứng về phía sai, Năm lần vì sao |
| Nói chính xác | Cấm nói, Người phiên dịch, Ra lệnh dựng màn hình, Đồng nghiệp từng chữ |

Ngoài ra có tập Quillport mỗi thứ Bảy ở mục 10 và phỏng vấn ở mục 22.

### Trong lúc nói

- **Nói theo lượt:** AI hỏi, bạn trả lời, AI hỏi tiếp. Không gọi thoại trực tiếp nên không tốn đường truyền.
- **Câu hỏi hiện bằng chữ,** muốn nghe thì bấm cho giọng có sẵn trong máy đọc. Web không tải file tiếng nào.
- **Nút Bí:** nói ý đó bằng tiếng Việt, app đưa một câu tiếng Anh ngắn, bạn nói lại rồi đi tiếp.
- **Nút Nói lại:** máy đọc lại câu hỏi chậm hơn. App vẫn khuyên hỏi bằng tiếng Anh trước: "Could you say that again?"
- **Im quá 6 giây** thì hiện từ mở đầu câu, chưa hiện cả câu.
- **AI không cắt lời để sửa.** Bạn sai thì nó dùng lại câu đúng một cách tự nhiên.
- **Từ nấc 3** câu hỏi ẩn chữ, máy đọc một lần, chạm mới hiện.
- **AI bị cài mục tiêu:** hỏi sao cho bạn phải dùng 1 điểm ngữ pháp và 2 cụm từ đang yếu.

### Sau khi nói

1. Hiện bản chữ, tô 3 lỗi đáng sửa nhất.
2. Nói lại từng câu đúng.
3. Kể lại lần hai. App đặt số từ mỗi phút và số chỗ bí của hai lần cạnh nhau.
4. Gợi ý một cách nói tự nhiên hơn cho đúng một câu, không viết lại cả bài.

**Vì sao đặt nhiều giờ vào đây:** một bài gộp 16 nghiên cứu thấy [luyện nói với hệ thống đối thoại có hiệu quả mức vừa](https://doi.org/10.1017/S0958344025100268).

**Muốn gọi thoại thật** thì mở app Gemini trên điện thoại, dùng lời dặn ở mục 64, mỗi tuần một lần. Xong dán bản chữ vào web để bắt lỗi.

**Xong khi:** dùng 7 ngày liền không phải mở Gemini web, và đổi nấc đúng luật trong 10 buổi thử.

## 12. Nói thành chữ, bắt lỗi trên chữ

```text
Nói ─► hai máy cùng chép ─► so hai bản ─► bắt lỗi trên chữ ─► Sổ lỗi ─► xoá tiếng
```

1. **Tiếng của bạn chỉ là file tạm,** đã nén, khoảng 2 MB mỗi ngày. Gửi đi chép bằng hai máy khác nhau: Gemini và Azure. Một máy chép hai lần thì dễ tự sửa hộ giống hệt nhau.
2. **Gemini chép y nguyên,** cả chỗ sai, chỗ lặp, chỗ ngập ngừng.
3. **Khi hai bản giống nhau:** bắt lỗi ở chỗ đó.
4. **Khi hai bản lệch nhau:** nếu bản y nguyên đúng là lỗi bạn từng mắc thì hỏi "Bạn có nói he work không?". Còn lại bỏ qua.
5. **Azure chấm phát âm** trong cùng lần nghe, trước khi xoá tiếng.
6. **Chọn 3 lỗi để hiện** theo thứ tự: làm người nghe hiểu sai, lặp nhiều lần, thuộc điểm đang học. Lỗi còn lại vẫn vào Sổ lỗi.
7. **Tiếng xoá ngay khi chấm xong,** lâu nhất 24 giờ nếu mất mạng.

**Không tính là lỗi:** "gonna", "wanna", câu cụt khi đối đáp, "uh", "well". Người bản xứ cũng nói vậy.

**Xong khi:** nói 15 câu cố ý sai và 15 câu đúng, bắt được ít nhất 10 câu sai, báo oan nhiều nhất 1 câu.

## 13. Sổ lỗi

Mọi lỗi từ đề đọc, lúc nói, bài viết, chỗ bí và cụm nghe sót bạn gõ vào đều vào một sổ, gom theo từng điểm.

| Điểm yếu | Mất điểm TOEIC | Sai khi nói | Hai tuần gần đây |
| --- | --- | --- | --- |
| he/she thêm s | 4 câu Part 5 | 9 lần | Còn 1 lần |
| Although hay despite | 3 câu Part 5 | Viết sai 2 lần | 3 lần |
| I'm stuck on | | Bí 2 lần | Đã tự nói được |

**Mỗi dòng lưu:** câu bạn nói hoặc chọn, câu đúng, lý do bằng tiếng Việt, điểm yếu nào, ở đâu, ngày nào.

**Bốn bậc của một điểm**

| Bậc | Nghĩa là | Lên khi |
| --- | --- | --- |
| 0 | Chưa gặp | |
| 1 | Nhận ra | Làm đúng khi đọc |
| 2 | Nói được khi được nhắc | Nói hoặc viết đúng lúc ôn thẻ, sửa lỗi |
| 3 | Tự bật ra | Tự nói đúng, 3 lần gần nhất đều đúng, ở 3 ngày khác nhau |

- **Ưu tiên lỗi hại cả hai bên,** rồi lỗi lặp nhiều, rồi lỗi lâu chưa gặp.
- **Bốn nhóm trên màn hình:** đang hay sai, đúng nhờ may, đang giảm, đã hết. Sai lại thì mở lại, không giấu.
- **Bấm vào là luyện ngay:** 5 câu trắc nghiệm hoặc 5 câu nói.
- **Nút "Tôi không nói vậy"** để bỏ dòng app nghe nhầm.
- **Gặp dưới 5 lần thì ghi "chưa đủ để biết".**
- **Phân biệt lỗi miệng và lỗi luật.** Bỏ s khi nói nhưng Part 5 vẫn đúng thì là lỗi âm cuối, đưa sang phát âm. Sai cả hai thì học lại ngữ pháp.
- **Chắc, ngờ ngợ hay đoán.** Trả lời xong bấm thêm một chạm. Đúng mà đoán thì vào nhóm "đúng nhờ may", vẫn bị hỏi lại. Sai mà chắc thì lên đầu danh sách, vì đó là chỗ hiểu nhầm luật.
- **Từ bạn lạm dụng.** Web đếm những từ bạn dùng mãi khi nói và viết, như very, good, thing, I think. Tuần sau bốc dạng Cấm từ dễ với đúng những từ đó.
- **Leo mượn lỗi của bạn.** Lỗi đứng đầu sổ sẽ hiện ra trong tin nhắn của Leo, bạn phải sửa cho cậu ấy.
- **Cuối tháng** có một trang tổng kết: 5 lỗi đã hết, 5 lỗi cứng đầu nhất.

**Xong khi:** lỗi từ cả đề thi lẫn lúc nói nằm chung một dòng, đếm khớp với bản chữ gốc.

## 14. Thẻ thông minh

### Một thẻ, năm cách hỏi

| Bậc | App hỏi | Ví dụ với "meet the deadline" |
| --- | --- | --- |
| 1 | Đọc câu rồi chọn nghĩa | We met the deadline, chọn "kịp hạn" |
| 2 | Điền chỗ trống | We worked late to (...) the deadline |
| 3 | Nhìn tiếng Việt, nói tiếng Anh | "Tụi mình không kịp hạn" |
| 4 | Dùng trong câu mới chưa gặp | "Why did your team work on Sunday?" |
| 5 | Tự dùng khi nói chuyện | Không ai nhắc |

- **Từ để nói:** từ hay gặp, cụm đi làm, cụm phỏng vấn, chỗ từng bí. Học tới bậc 5.
- **Từ chỉ cần nhận ra:** từ hiếm trong đề như "reimbursement". Dừng ở bậc 2.

### Năm loại thẻ

| Loại | Mặt trước | Dùng cho |
| --- | --- | --- |
| Cụm từ | Ý tiếng Việt trong một câu thật | Nói, viết, Part 7 |
| Họ từ | We need to make a (...) (decide, decision, decisive) | Part 5, 6 |
| Cụm nghe sót | Cụm bạn gõ vào sau khi nghe ngoài | Nghe và nói |
| Lỗi của bạn | "He work with me", sửa lại và nói to | Ngữ pháp khi nói |
| Khung câu | "I'm stuck on (...)", mỗi lần một chỗ trống khác | Tình huống, phỏng vấn |

### Thông minh ở chỗ nào

- **Tự chấm.** App nghe bạn nói và đo giây. Đúng mà chậm hơn 3 giây thì tính là chưa chắc.
- **Lịch ôn riêng cho từng thẻ,** theo đúng những lần bạn nhớ và quên.
- **Học trước từ của đề sắp làm.** Mai có Part 7 thì hôm nay thẻ mới lấy từ chính bài đó.
- **Quên 4 lần thì đổi cách:** đổi câu ví dụ, đặt cạnh từ hay nhầm, rồi cài vào cuộc nói chuyện hôm sau.
- **Tách cặp dễ lẫn.** "borrow" và "lend" không ra cùng ngày.
- **Tự sinh từ Sổ lỗi,** kèm câu gốc.
- **Câu ví dụ có người quen.** Trong ba câu ví dụ có một câu lấy từ Quillport, như "Priya moved the deadline again", để từ dính vào một chuyện bạn đã biết.
- **Chế độ rảnh tay:** giọng có sẵn trong máy đọc tiếng Việt, bạn nói tiếng Anh, máy đọc đáp án. Dùng khi đi bộ hay ngồi xe.
- **Chế độ im lặng:** gõ chữ thay cho nói khi ở chỗ đông người.

### Mỗi ngày bao nhiêu

Ba mức, đổi lúc nào cũng được. **Mặc định là Vừa.** Đã chạy thử 315 ngày bằng [thuật toán ôn đang dùng trong Anki](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md), tính 7 giây mỗi thẻ ôn, 35 giây mỗi thẻ mới, nghỉ Chủ Nhật:

| Mức | Thẻ mới mỗi ngày | Trần thẻ ôn | Mỗi ngày mất | Sau 315 ngày học được |
| --- | --- | --- | --- | --- |
| Nhẹ | 8 | 60 | 9 đến 11 phút | 1.500 đến 2.000 |
| **Vừa** | **15** | **100** | **16 đến 18 phút** | **2.800 đến 3.600** |
| Cày | 25 | 160 | 26 đến 28 phút | 4.400 đến 5.900 |

- Con số thấp là khi trí nhớ kém hơn bình thường 10%.
- Nghỉ 10 ngày ở mức Vừa mà không có trần thì ngày đầu phải ôn 71 phút. Có trần thì vẫn khoảng 17 phút mỗi ngày, chừng một tuần là hết tồn.
- Bị dồn thì app tự ngừng thẻ mới. Từ tuần 44 tới khi thi thì ngừng thẻ mới, chỉ ôn.

**Xong khi:** 14 ngày liền tự có thẻ mới, không phải nhập tay từ nào.

## 15. Kho từ vựng

**Mục tiêu: khoảng 8.000 mục từ sau khi bỏ trùng.** Nạp đủ vào kho để tra, kiểm tra và lọc. Mỗi ngày học bao nhiêu thì theo mức thẻ.

| Lớp | Số mục | Vì sao |
| --- | --- | --- |
| [Từ nền NGSL](https://www.newgeneralservicelist.com/new-general-service-list) | Khoảng 2.800 | Nhóm làm danh sách đo được nó phủ 94% đề TOEIC |
| [Từ TOEIC, TSL](https://www.newgeneralservicelist.com/toeic-service-list) | Khoảng 1.200 | Cộng với lớp trên thì phủ 98,5% |
| [Từ kinh doanh, BSL](https://www.newgeneralservicelist.com/business-service-list) | Khoảng 1.700 | Họp, hợp đồng, email công việc |
| Từ học thuật, NAWL | Khoảng 960 | Đọc docs, báo cáo, bài blog kỹ thuật |
| Cụm hay đi cùng nhau | Khoảng 1.500 | make a decision, meet a deadline |
| Cụm động từ | Khoảng 300 | figure out, set up, roll back |
| Từ nghề IT | Khoảng 600 | Giao diện, máy chủ, dữ liệu, kiểm thử, họp nhóm |
| Từ của riêng bạn | Lớn dần | Từ Sổ lỗi và từ bạn chạm lưu |

1. **Đo trước, học sau.** Bài 100 từ khoảng 6 phút, có cài vài từ bịa để biết ai đoán bừa. Từ đã biết thì bỏ qua. Đo lại mỗi quý.
2. **Xếp theo số lần xuất hiện trong chính kho đề của bạn.** Từ gặp ở 40 đề học trước từ gặp ở 1 đề.
3. **Mỗi từ một trang:** nghĩa, họ từ, cụm hay đi cùng, các câu có nó trong đề, phiên âm, nút cho máy đọc, bậc hiện tại, từ hay nhầm.
4. **Trước mỗi đề app báo** "bạn biết 93% số từ của đề này", bấm một nút là lấy từ thiếu thành thẻ.
5. **Tìm và lọc** theo chủ đề ở mục 37, theo Part, theo bậc, theo lớp.
6. **Chạm từ ở bất kỳ đâu trong app** đều mở được trang của nó.

**Nạp hàng loạt trên máy tính, mỗi lô 100 từ:** lấy từ trong danh sách, tìm câu trong đề của bạn, VOA và Tatoeba, AI viết nghĩa tiếng Việt, AI soát lại lần hai không nhìn lần một. Hai lần không khớp thì để riêng, không cho vào kho. Bốn danh sách từ dùng giấy phép Creative Commons, phải ghi nguồn. Nạp theo thứ tự lớp trong bảng, mỗi đêm 5 lô, khoảng 16 đêm là đủ kho.

**Xong khi:** đủ 8.000 mục có nghĩa và câu ví dụ, thử ngẫu nhiên 50 từ không sai quá 1.

## 16. Kho ngữ pháp

**Học đủ từ gốc, ba vòng trong năm.** Danh sách từng bài ở mục 32.

| Vòng | Tuần | Số bài | Học gì |
| --- | --- | --- | --- |
| 1. Gốc | 1 đến 31, trừ Tết và tuần đệm | 28 | 24 bài đang có và 4 bài Part 5 hay hỏi mà kho chưa có |
| 2. Dễ nhầm | 32 đến 45, trừ tuần đệm | 12 | Đặt hai điểm cạnh nhau để phân biệt |
| 3. Nói cho khéo | 47 đến 52 | 6 | Nói lịch sự, nói giảm, nói chắc chắn đến đâu |

**Một bài có gì**

1. Ba câu ví dụ, tự đoán luật trước.
2. Luật bằng tiếng Việt trong nửa trang.
3. Bẫy hay gặp trong Part 5.
4. Ba mức bài tập: chọn đáp án, sửa câu sai, đổi câu Việt sang Anh bằng miệng.
5. Những câu chính bạn đã sai ở điểm này.
6. Năm câu nói về mình.

- **60 câu mỗi bài, cả kho khoảng 2.800 câu,** gấp 7 lần 399 câu hiện có. 20 câu dễ, 25 câu như Part 5 thật, 15 câu khó. Bù trước 4 bài chưa có câu nào và 2 bài chỉ có 3 câu.
- **Mỗi câu có lời giải tiếng Việt** và nút mở đúng đoạn luật liên quan.
- **Xem tự do** bất kỳ bài nào, có liên kết sang bài liên quan.
- **Bản đồ ngữ pháp:** nhìn một trang thấy bài nào mới nhận ra, bài nào đã tự nói được.
- **Kiểm tra 20 câu** đầu mỗi quý, trộn mọi bài đã học.
- **Lấy bài mới** vẫn qua các bước tải, tách, lọc, AI duyệt đang có.

**Xong khi:** cả 46 bài đủ nội dung, câu trắc nghiệm nào cũng qua hai lần duyệt.

## 17. Nghe ở ngoài, ghi kết quả vào web

Web không phát bài nghe. Phần này chỉ để nghe ngoài không bị quên và vẫn nối được với phần còn lại.

| Khi nào | Nghe gì | Bao lâu |
| --- | --- | --- |
| Thứ Hai, Tư, Sáu | Sách ETS có file nghe, từng Part | 20 phút |
| Thứ Ba, Năm | [VOA Learning English](https://learningenglish.voanews.com/p/6861.html), từ chặng 3 đổi sang [podcast NASA](https://www.nasa.gov/podcasts/houston-we-have-a-podcast/) | 20 phút, lúc đi đường |
| Chủ Nhật | Một video đúng sở thích hoặc công việc | 15 đến 20 phút |
| Mỗi bốn tuần, và mỗi tuần ở chặng 4 | Trọn phần nghe của một đề ETS | 45 phút |

**Cách nghe một đoạn:** nghe một lần không chữ, nghe lại và ghi chỗ sót, mở chữ ra xem, nói đuổi theo 3 câu khó, nghe lại lần cuối không chữ.

**Ba thứ gõ vào web, mất 1 phút**

1. **Phiếu đáp án:** gõ A, B, C, D cho đề nghe, web chấm theo đáp án đã nạp. Hoặc chỉ gõ số câu đúng mỗi Part.
2. **Cụm nghe sót:** gõ hoặc dán vào, web tự thành thẻ và đưa vào phần nói.
3. **Số phút đã nghe.**

Danh sách 26 chỗ nối âm ở mục 35 dùng để đối chiếu khi nghe không ra.

## 18. Phát âm

Nằm trong phần nói, không phải bài nghe.

- Chọn một câu, máy đọc mẫu bằng giọng có sẵn, bạn đọc lại, web tô màu từng từ. Tiếng của bạn chấm xong là xoá.
- **Mỗi câu chỉ báo một chỗ cần sửa.**
- **Bốn thứ được chấm:** âm cuối, trọng âm từ, chỗ nối âm, chỗ ngắt câu.
- **Mỗi tuần một âm trọng tâm** theo lịch, danh sách ở mục 35. Âm nào Sổ lỗi báo thì chen lên trước.
- **Đọc to một đoạn 45 giây** theo dạng TOEIC Speaking câu 1 và 2, mỗi hai tuần một lần.
- **Lỗi âm cuối được nối với ngữ pháp:** nói "work" thay cho "works" thì web xem sai do miệng hay do quên luật.

**Mục tiêu là người nghe hiểu ngay,** không phải nói giống người Mỹ.

**Xong khi:** đọc 20 từ cố ý bỏ âm cuối, web bắt được ít nhất 14, báo oan nhiều nhất 3.

## 19. Phòng đọc

- Chạm một từ ra nghĩa trong đúng câu đó, chạm giữ để lưu cả cụm.
- **Dán được một trang docs đang cần cho công việc.** App đánh dấu trước từ chưa biết và tóm ý từng đoạn sau khi bạn đọc xong, không tóm trước.
- **Tách câu dài:** bấm vào câu, app tô chủ ngữ, động từ chính, phần bổ nghĩa.
- **Đọc theo nhịp:** đo số từ mỗi phút. Part 7 cần khoảng 150 từ mỗi phút mới kịp, đây là ước lượng.
- **Đọc xong nói lại ý chính trong 30 giây.**
- **Bốn mức bài đọc:** truyện ngắn đúng trình độ, bài VOA, bài Part 7, docs và blog kỹ thuật.
- **Truyện ngắn tự soạn:** AI viết truyện 200 đến 400 từ, cài sẵn 10 từ bạn đang học. Đọc mỗi tối một truyện.

**Xong khi:** đọc một trang docs lạ, chạm không quá 5 từ, nói lại đúng ý chính.

## 20. Phòng viết

Mỗi tuần một bài vào thứ Năm, thêm bài ngắn khi muốn.

| Từ | Viết gì | Dài |
| --- | --- | --- |
| Tuần 1 | 3 đến 5 câu về bài vừa đọc, theo khung có sẵn | 30 đến 50 từ |
| Tuần 13 | Trả lời email vừa đọc | 60 đến 80 từ |
| Tuần 27 | Mô tả pull request, báo một bug, ghi lại cuộc họp | 80 đến 120 từ |
| Tuần 35 | Bài nêu ý kiến kiểu TOEIC Writing | 150 rồi 300 từ |
| Tuần 47 | Thư xin việc, tin nhắn cho người tuyển dụng, mục giới thiệu trong CV | 120 từ |

**Một bài đi qua bốn bước**

1. Gõ, không tra gì.
2. Web gạch chỗ sai nhưng **chưa cho đáp án,** bạn tự sửa trước.
3. Hiện câu đúng và lý do tiếng Việt, lỗi vào Sổ lỗi chung.
4. Xem một bản viết tự nhiên hơn, chọn 2 cụm lưu thành thẻ.

- **Viết xong thì nói lại** nội dung đó trong 30 giây.
- **So bài cùng loại:** email tháng 3 và email tháng 9 đặt cạnh nhau.
- **Kho mẫu:** 40 mẫu email, 10 mẫu pull request và báo bug, 10 mở bài và kết bài nêu ý kiến.

## 21. Phòng luyện đề

**Trong web chỉ còn Part 5, 6, 7.** Giữ những gì phòng thi đang có: chọn phần, bấm giờ, đặt cờ, tô chữ, ghi chú, làm lại câu sai. Thêm:

- **Thời gian từng câu.** Chỉ ra câu nào ngốn giờ mà vẫn sai.
- **Đánh dấu câu đoán,** một chạm, dùng được cả khi bấm giờ. Cuối đề biết bao nhiêu câu đúng thật, bao nhiêu câu đúng nhờ may.
- **Gắn mỗi câu với một điểm** trong Sổ lỗi: điểm ngữ pháp, loại bẫy, cụm từ.
- **Lời giải tiếng Việt soạn sẵn,** AI được cho biết đáp án đúng trước khi giải thích.
- **Bảng, lịch, hoá đơn trong Part 7** viết lại thành bảng chữ, không dùng ảnh.
- **Phiếu đáp án nghe** cho đề làm ở ngoài.

### Kho đề

**Mục tiêu cuối năm: khoảng 190 đề đọc, 19.000 câu.**

| Nguồn | Số đề đọc | Dùng để |
| --- | --- | --- |
| Đề đã có trên máy, chỉ lấy phần chữ | 92 | Luyện hằng ngày |
| Sách ETS | 9 đến 10, mua thêm sách thì nạp thêm | Đo |
| Đề web tự soạn | 8 đề mỗi tháng, khoảng 88 đề | Luyện không giới hạn, nhắm đúng chỗ yếu |

Lời thoại Part 3, 4 và câu hỏi Part 2 của 92 đề vẫn giữ dạng chữ, làm bài nói: khoảng 2.300 câu hỏi phản xạ, 1.200 đoạn đóng vai, 900 bài kể lại.

**Đề web tự soạn chạy thế nào**

1. Lấy khung một đề thật: số câu, loại câu, độ dài, chủ đề từng Part.
2. AI viết đề mới với từ và ngữ pháp bạn đang cần, không chép câu có sẵn. Mỗi đề có một bài đôi là thư từ của Quillport, làm đề cũng biết thêm chuyện.
3. Một AI khác **làm thử đề mà không biết đáp án.** Lệch đáp án thì bỏ câu đó, viết lại.
4. Câu bị bạn bấm báo sai thì gỡ khỏi kho.

Đề tự soạn chỉ để luyện, không dùng để đoán điểm.

### Từng Part

| Part | Số câu | Bẫy hay gặp | Cách làm |
| --- | --- | --- | --- |
| 5 | 30 | Bốn từ cùng họ. Liên từ và giới từ gần nghĩa. Thì của động từ | Nhìn từ trước và sau chỗ trống trước, dịch sau. Quá 24 giây thì chọn rồi đi |
| 6 | 16 | Chọn câu chèn vào đoạn. Từ nối như however, therefore | Đọc cả câu trước và câu sau |
| 7, bài đơn | 29 | Đáp án đổi chữ nhưng cùng ý. Hỏi nghĩa của từ trong bài | Đọc câu hỏi trước, tìm chỗ chứa đáp án |
| 7, bài đôi và ba | 25 | Phải ghép hai văn bản. Chi tiết sau sửa lại chi tiết trước | Đọc email trước, bảng sau, để ý ngày và tên |

**Chia 75 phút:** Part 5 trong 10 phút, Part 6 trong 8 phút, Part 7 trong 55 phút, chừa 2 phút kiểm lại. Web nhắc khi quá giờ từng phần.

**Phần nghe, làm ở ngoài:** Part 1 có 6 câu, Part 2 có 25, Part 3 có 39, Part 4 có 30. Với Part 3 và 4, đọc trước câu hỏi trong lúc máy đọc hướng dẫn.

### Đề thật để dành

- **Cần hai quyển ETS có file nghe:** một quyển luyện nghe hằng ngày, một quyển chỉ để đo.
- Quyển để đo dùng 9 đề: đầu vào, cuối ba chặng đầu và 5 đề ôn thi. Các đề thử bốn tuần còn lại lấy phần nghe từ quyển luyện.
- **Đăng ký thi ngày 20/11 khi** hai đề thật của tuần 41 và 42 đều đạt 700 theo bảng quy đổi trong sách. Sách không có bảng thì lấy mốc đúng 75% mỗi nửa, đây là ước lượng có lấy dư. Chưa đạt thì thi đợt 18/12.

### Tuần thi

| Khi nào | Làm gì |
| --- | --- |
| Trước 7 ngày | Đề thật cuối cùng, đúng giờ thi thật |
| Trước 6 đến 3 ngày | Chỉ xem Sổ lỗi, ôn thẻ, mỗi ngày một phần ngắn |
| Trước 2 ngày | Đọc lại bài đã hiểu, xem lại giờ từng Part |
| Hôm trước | Nghỉ, chuẩn bị giấy tờ theo hướng dẫn của IIG |
| Sau khi thi | Ghi điểm vào app, nghỉ 2 ngày, sang chặng 5 |

## 22. Phòng phỏng vấn

Mục tiêu công việc nên có phòng riêng, mở từ tuần 14.

- **30 câu hỏi ở mục 36,** chia ba nhóm: bản thân, dự án, kỹ thuật.
- **Mỗi câu một thẻ chuyện:** bối cảnh, việc phải làm, bạn làm gì, kết quả. Viết ý bằng tiếng Việt trước, app giúp thành câu ngắn.
- **Ba lần nói cho mỗi câu:** 2 phút, 1 phút rưỡi, 1 phút.
- **AI hỏi vặn** dựa trên câu trả lời, không theo danh sách.
- **Phỏng vấn thử 20 phút** mỗi tháng từ tháng 8, không nút Bí.
- **Dán tin tuyển dụng vào,** app chọn câu hỏi hợp với tin đó và liệt kê từ cần biết.

**Xong khi:** trả lời được 30 câu, mỗi câu 1 phút, không nhìn gì.

## 23. Nói với người thật

AI không làm bạn run, người thật thì có. Từ tháng 4 bắt đầu, tăng dần:

| Từ | Bao lâu một lần | Làm gì |
| --- | --- | --- |
| Tháng 4 | Mỗi tháng | 20 phút với một người bạn cùng học |
| Tháng 7 | Hai tuần | 30 phút, câu lạc bộ tiếng Anh hoặc bạn trao đổi ngôn ngữ |
| Tháng 10 | Mỗi tháng | Giảm để ôn thi |
| Tháng 12 | Mỗi tuần | Phỏng vấn thử với người đi làm IT |

**Bí chuyện để nói thì chơi.** Cấm nói, Bảng rời, Hai thật một dối, Phỏng vấn ngược, Hai mươi câu hỏi đều chơi được hai người trên một máy: web phát thẻ và bấm giờ, hai người nói với nhau. Đỡ ngượng hơn ngồi tập hội thoại.

App giúp trước và sau: gợi ý 5 câu hỏi để mở chuyện, ba khung câu cứu nguy, và một trang ghi nhanh chỗ bí ngay sau buổi nói để đưa vào Sổ lỗi. Không ghi âm người khác.

## 24. Việc thật mỗi tháng

Mỗi tháng làm xong một thứ dùng được ngoài đời, bằng tiếng Anh.

| Tháng | Việc | Tính là xong khi |
| --- | --- | --- |
| 1 | Tự giới thiệu 1 phút | Nói không nhìn, không bí |
| 2 | Kể một ngày làm việc | 2 phút |
| 3 | Giải thích một bug đã sửa | 3 phút, có nguyên nhân và cách sửa |
| 4 | Báo tiến độ như họp buổi sáng | 5 ngày liền, mỗi ngày 1 phút |
| 5 | Xem một video kỹ thuật 10 phút, kể lại | Đúng 3 ý chính |
| 6 | Giới thiệu một dự án tự làm | 5 phút, có màn hình đi kèm |
| 7 | Viết README của một dự án bằng tiếng Anh | Người khác đọc và chạy được |
| 8 | Phỏng vấn thử lần đầu | 20 phút |
| 9 | Tranh luận: vì sao chọn công nghệ này | Trả lời được 5 câu hỏi vặn |
| 10 | Dạy một người mới một khái niệm | 5 phút, không dùng tiếng Việt |
| 11 | Thi TOEIC | Có điểm |
| 12 | Phỏng vấn thử với người thật | 20 phút |

## 25. Đo tiến bộ

**Bài đo bốn tuần, luôn giống nhau:** 5 câu hỏi cố định, một email phải trả lời, một đề trọn bộ.

Năm câu cố định:

1. Tell me about yourself.
2. What did you do at work last week?
3. Describe a problem you solved.
4. What would you do if you missed a deadline?
5. Why do you want to improve your English?

| Con số | Nghĩa là gì |
| --- | --- |
| Đúng bao nhiêu phần trăm mỗi Part | Tiến bộ thi |
| Giây trước khi mở miệng | Phản xạ, con số nên nhìn nhất |
| Số từ mỗi phút | Độ trôi chảy |
| Số chỗ bí mỗi 5 phút | Thiếu câu để dùng |
| Số lỗi mỗi 100 từ khi viết | Viết đúng tới đâu |
| Số phút và số câu đúng khi nghe ngoài | Phần nghe, tự gõ vào |
| Số lỗi đã hết | Sổ lỗi có tác dụng không |
| Số từ đã biết | Kho từ |
| Dạng bài nào trị lỗi tốt nhất cho bạn | Để bộ trộn ra đúng thứ |
| Số giờ đã học | Để hiểu vì sao các số kia tăng hay đứng |

- **So hai bản chữ** của cùng một câu hỏi, tháng đầu và tháng này, đặt cạnh nhau.
- **Tổng kết tháng, quý và năm** tự soạn, mỗi bản một trang.
- **Không đoán điểm 990** trong app. Chỉ nhập điểm theo bảng quy đổi của sách hoặc điểm thi thật.

## 26. Bộ chọn bài và giữ nhịp

**Bộ chọn bài** trả lời một câu: hôm nay học gì. Theo thứ tự:

1. Hôm nay thứ mấy, đang chặng nào, tuần A, B, C hay D, thì ra Part và dạng bài.
2. Lấy đề kế tiếp có Part đó, và lời thoại hợp để nói hoặc viết.
3. Lấy 1 điểm ngữ pháp và 2 cụm từ xếp đầu Sổ lỗi, cài vào dạng bài, phần nói và tập Quillport.
4. Lấy thẻ sắp quên và thẻ của bài ngày mai.
5. Kiểm nấc nói, tăng hay lùi.
6. Hôm qua học dưới 10 phút thì hôm nay đề nghị buổi 15 phút.

**Giữ nhịp**

- **Một nút Bắt đầu.** Mở app không phải nghĩ.
- **Nhắc một lần mỗi ngày** vào giờ bạn hay học, không nhắc lần hai.
- **Chuỗi theo tuần,** không theo ngày. Lỡ một hôm không mất gì.
- **Xong buổi** chỉ hiện một câu: hôm nay bạn hết lỗi gì hoặc nói nhanh hơn bao nhiêu.
- **Ba dòng vì sao:** ngày 4/1 viết 3 dòng vì sao học. App chỉ hiện lại khi bạn nghỉ hơn 7 ngày.
- **Không** huy hiệu, cửa hàng, bảng xếp hạng.

## 27. Kho kiểm tra

20 kiểu, làm lúc nào cũng được, không giới hạn số lần. Mọi câu sai đều về Sổ lỗi.

| Số | Kiểu | Gồm | Mất | Khi nào web gợi ý |
| --- | --- | --- | --- | --- |
| 1 | Đầu vào | Một đề, 100 từ, 5 câu nói, 1 email | 3 giờ, chia hai ngày | Tuần 1 |
| 2 | Khởi động | 5 câu trộn từ bài hôm qua | 2 phút | Đầu mỗi buổi |
| 3 | Mini test theo Part | Part 5, 6 hoặc 7, 10 đến 30 câu | 5 đến 20 phút | Lúc rảnh |
| 4 | Nửa phần đọc | 50 câu | 35 phút | Giữa tuần |
| 5 | Trọn phần đọc | 100 câu, không dừng | 75 phút | Thứ Bảy |
| 6 | Đề từ Sổ lỗi | 30 câu mới, trúng 6 điểm yếu nhất | 15 phút | Chủ Nhật |
| 7 | Câu sai quay lại | Câu từng sai, 30 ngày sau hỏi lại | 10 phút | Mỗi tuần |
| 8 | Từ vựng tuần | 40 từ của tuần | 8 phút | Chủ Nhật |
| 9 | Từ vựng tháng | 100 từ, có từ bịa để chống đoán | 15 phút | Cuối tháng |
| 10 | Họ từ | 30 câu chọn đúng dạng từ | 8 phút | Tuần sai Part 5 nhiều |
| 11 | Cụm đi cùng nhau | make hay do, meet hay reach | 8 phút | Mỗi hai tuần |
| 12 | Cuối bài ngữ pháp | 15 câu, đúng 12 mới qua | 6 phút | Thứ Ba |
| 13 | Ngữ pháp trộn | 40 câu, mọi bài đã học | 15 phút | Mỗi tháng |
| 14 | Tìm chỗ sai | 20 câu, mỗi câu sai một chỗ hoặc không sai | 8 phút | Tuần viết sai nhiều |
| 15 | Việt sang Anh | 20 câu, nói hoặc gõ | 10 phút | Mỗi tuần |
| 16 | Phản xạ nói | 15 câu hỏi, 3 giây phải trả lời | 6 phút | Thứ Hai |
| 17 | Thi nói kiểu TOEIC | 9 câu không cần ảnh, đúng giờ như thật | 17 phút | Mỗi tháng |
| 18 | Thi viết kiểu TOEIC | 2 email và 1 bài ý kiến | 50 phút | Mỗi hai tháng |
| 19 | Đọc nhanh | Một bài, đo số từ mỗi phút, 5 câu hỏi | 5 phút | Mỗi tuần |
| 20 | Sinh tồn | Làm tới khi sai 3 câu, câu khó dần | Tuỳ | Lúc rảnh |

- **Tự trộn đề:** chọn Part, chủ đề, độ khó, số câu, có bấm giờ hay không, chỉ lấy câu chưa làm hoặc chỉ lấy câu từng sai.
- **Kết quả nào cũng có:** câu sai, lý do, thời gian từng câu, so với lần trước cùng kiểu.
- **Bộ thi nói và viết:** lấy các câu không cần ảnh trong 6 bộ hiện có, mỗi tháng xưởng soạn thêm 2 bộ mỗi loại.
- **In ra giấy** được, để tập tô như thi thật.

## 28. Công cụ thêm

22 công cụ, mở lúc nào cũng được. Trò từ vựng và bài viết ngắn nằm ở kho dạng bài, mục 7.

| Nhóm | Công cụ | Làm gì |
| --- | --- | --- |
| Tra cứu | Từ điển trong web | Tra Anh Việt và Việt Anh, có câu trong đề, không cần mạng với 8.000 mục trong kho |
| Tra cứu | Tìm toàn web | Gõ một từ, ra thẻ, câu trong đề, bài ngữ pháp, lỗi cũ |
| Tra cứu | Hỏi về câu này | Bấm vào câu bất kỳ, hỏi bằng tiếng Việt |
| Tra cứu | Phân biệt hai từ | Gõ "say, tell", ra khác nhau chỗ nào kèm ví dụ |
| Tra cứu | Dán chữ bất kỳ | Dán lời video, bài hát, tài liệu, web tô từ mới và làm thẻ |
| Tra cứu | Tiện ích trình duyệt | Đang đọc docs hay GitHub trên máy tính, bôi đen một cụm là lưu thẳng vào kho kèm câu chứa nó |
| Nói | Nói sao cho tự nhiên | Gõ ý tiếng Việt, ra ba cách: thân mật, thường, lịch sự |
| Nói | Tập trước cuộc họp | Dán nội dung họp, bỏ tên khách và số liệu trước, web soạn câu cần nói và câu hỏi có thể gặp |
| Nói | Cuốn sách về tôi | 120 câu hỏi về đời bạn, cuối năm ghép thành một cuốn |
| Viết | Sửa nhanh | Dán câu tiếng Anh, sửa và nói vì sao |
| Viết | Mẫu email và báo bug | Điền chỗ trống, chép ra dùng |
| Viết | Mượn câu | Gặp một câu hay thì lưu lại, web giữ khung, cả tuần hỏi bạn đặt câu mới trên khung đó |
| Viết | Từ bạn lạm dụng | Danh sách từ dùng quá nhiều và ba từ thay được |
| Đọc | Truyện mỗi tối | Truyện ngắn cài 10 từ đang học |
| Đọc | Docs hằng ngày | Mỗi ngày một đoạn docs ngắn đúng công nghệ bạn dùng |
| Đọc | Hồ sơ Quillport | Đọc lại mọi tập, mọi email bạn đã gửi, như một cuốn truyện có bạn trong đó |
| Tự chế | Tự chế dạng bài | Tả ý tưởng bằng tiếng Việt, AI ghép khung và cách chấm, web thêm vào kho |
| Tự chế | Tự chế vụ án | Chọn nghi phạm và chỗ xảy ra, AI soạn, AI khác phá thử rồi mới đưa bạn |
| Quản lý | Ghi chú | Ghi vào từ, câu, bài bất kỳ, tìm lại được |
| Quản lý | Thử thách tuần | Tự đặt, ví dụ 200 câu Part 5 hay 5 buổi nói |
| Quản lý | Xuất ra ngoài | Thẻ ra Anki, Sổ lỗi ra bảng tính, đề ra PDF |
| Quản lý | Nền tối, cỡ chữ, phím tắt | Học đêm và học trên máy tính cho nhanh |

Các công cụ cần AI chỉ gọi khi bạn bấm, nên không ăn vào hạn mức của buổi học.

---

# D. Nội dung cả năm

## 29. Lịch 52 tuần

Lịch này nằm sẵn trong web, tự hiện đúng tuần. Cột Âm là âm hoặc chỗ nối âm trọng tâm khi nói. Đề nói dùng cho thứ Ba. Tình huống là việc phải làm trong tập Quillport thứ Bảy, mỗi tình huống dùng cho hai tập liền, tập sau khó hơn. Tên từng tập ở mục 30. Tuần có đề thử thì tập truyện chuyển sang thứ Sáu. Lỡ tuần nào thì cả bảng lùi một tuần cho tới tuần đệm kế tiếp.

### Chặng 1: lấy lại gốc

| Tuần | Ngày | Ngữ pháp | Đề nói | Tình huống | Chủ đề từ | Âm | Mốc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 4/1 đến 10/1 | Từ loại và bốn quy tắc gốc | Căn phòng và đồ vật quanh bạn | Chào hỏi, giới thiệu buổi đầu, lần 1 | Văn phòng và đồ dùng | t, d cuối | Đề đầu vào, đề thật |
| 2 | 11/1 đến 17/1 | To be và hiện tại đơn | Giới thiệu bản thân | Chào hỏi, giới thiệu buổi đầu, lần 2 | Con người và chức danh | want to |  |
| 3 | 18/1 đến 24/1 | He/she thêm s, phủ định, câu hỏi | Công việc và một ngày làm việc | Hỏi lại khi nghe không kịp, lần 1 | Lịch và cuộc hẹn | s, z cuối |  |
| 4 | 25/1 đến 31/1 | Đại từ: I, me, my, mine | Gia đình và bạn bè | Hỏi lại khi nghe không kịp, lần 2 | Email và thư từ | going to | Đề thử |
| 5 | 1/2 đến 7/2 | Nghỉ Tết | Thẻ 5 phút mỗi ngày |  |  |  |  |
| 6 | 8/2 đến 14/2 | Nghỉ Tết | Thẻ 5 phút mỗi ngày |  |  |  |  |
| 7 | 15/2 đến 21/2 | There is, số nhiều, a và the | Nơi đang sống hoặc quê mình | Nói chuyện phiếm trước giờ họp, lần 1 | Điện thoại và lời nhắn | k, g cuối |  |
| 8 | 22/2 đến 28/2 | Some, any, much, many | Đồ ăn trong tủ lạnh và chuyện chi tiêu | Nói chuyện phiếm trước giờ họp, lần 2 | Họp hành | have to | Đề thử |
| 9 | 1/3 đến 7/3 | Quá khứ đơn | Lần thắng giải hackathon | Gọi đồ ăn, mua đồ, trả hàng, lần 1 | Mua sắm | ed cuối |  |
| 10 | 8/3 đến 14/3 | Quá khứ phủ định, câu hỏi, in on at | Một chuyến đi đáng nhớ | Gọi đồ ăn, mua đồ, trả hàng, lần 2 | Nhà hàng | got to |  |
| 11 | 15/3 đến 21/3 | Câu hỏi với what, where, when, why, how | Phỏng vấn một người bạn | Hẹn giờ, đổi giờ họp, lần 1 | Giao hàng và kho | p, b cuối |  |
| 12 | 22/3 đến 28/3 | Hiện tại tiếp diễn, will, going to | Báo tiến độ và chỗ đang kẹt | Hẹn giờ, đổi giờ họp, lần 2 | Hoá đơn và thanh toán | should have | Đề thật, cửa 1 |

### Chặng 2: đáp kịp

| Tuần | Ngày | Ngữ pháp | Đề nói | Tình huống | Chủ đề từ | Âm | Mốc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 13 | 29/3 đến 4/4 | Giới từ chỉ nơi chốn | Chỉ đường tới nhà hoặc công ty | Báo tiến độ buổi sáng, lần 1 | Ngân hàng | f, v cuối |  |
| 14 | 5/4 đến 11/4 | Quá khứ tiếp diễn | Một bug khó đã sửa | Báo tiến độ buổi sáng, lần 2 | Đi lại và sân bay | could have, would have |  |
| 15 | 12/4 đến 18/4 | Hiện tại hoàn thành | Một dự án tự làm | Nhờ giúp khi bị kẹt, lần 1 | Khách sạn | ch, j cuối |  |
| 16 | 19/4 đến 25/4 | Used to | Hồi nhỏ khác bây giờ thế nào | Nhờ giúp khi bị kẹt, lần 2 | Tuyển dụng | kind of | Đề thử |
| 17 | 26/4 đến 2/5 | Want to, enjoy cộng -ing | Cuối tuần thường làm gì | Gọi điện và để lại lời nhắn, lần 1 | Đào tạo | th không rung |  |
| 18 | 3/5 đến 9/5 | Can, should, have to, good at | Điểm mạnh, điểm yếu | Gọi điện và để lại lời nhắn, lần 2 | Lương và phúc lợi | a lot of |  |
| 19 | 10/5 đến 16/5 | **Tuần đệm:** học lại bài yếu nhất | Đề nói lại đề bí nhiều nhất | Tình huống yếu nhất | Không thêm thẻ mới | Âm yếu nhất |  |
| 20 | 17/5 đến 23/5 | Từ chỉ mức thường xuyên | Thói quen học tập và sức khoẻ | Giải thích một bug, lần 1 | Quảng cáo | th rung | Đề thử |
| 21 | 24/5 đến 30/5 | So sánh | Dùng AI khi code | Giải thích một bug, lần 2 | Sự kiện và hội thảo | out of |  |
| 22 | 31/5 đến 6/6 | Too và enough | Một thứ quá đắt hoặc chưa đủ tốt | Hỏi cho rõ yêu cầu, lần 1 | Sản xuất | sh và s |  |
| 23 | 7/6 đến 13/6 | Because, so, to | Vì sao chọn nghề lập trình web | Hỏi cho rõ yêu cầu, lần 2 | Bảo trì và sửa chữa | did you |  |
| 24 | 14/6 đến 20/6 | Although hay despite, because hay because of | Một lần trễ hạn hoặc hiểu sai yêu cầu | Xin thêm thời gian, lần 1 | Nhà đất và thuê mặt bằng | Cụm đầu st, sp, sk |  |
| 25 | 21/6 đến 27/6 | Who và that | Một bộ phim, game hoặc cuốn sách | Xin thêm thời gian, lần 2 | Hợp đồng | would you |  |
| 26 | 28/6 đến 4/7 | Câu bị động | Một request đi từ trình duyệt tới database | Khách sạn, sân bay, đi lại, lần 1 | Sức khoẻ | Cụm đầu tr, dr, pr | Đề thật, cửa 2 |

### Chặng 3: nói tự do

| Tuần | Ngày | Ngữ pháp | Đề nói | Tình huống | Chủ đề từ | Âm | Mốc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 27 | 5/7 đến 11/7 | Câu với if | Giải thích Vue cho người mới | Khách sạn, sân bay, đi lại, lần 2 | Bảo hiểm | don't you |  |
| 28 | 12/7 đến 18/7 | Interested hay interesting | Thứ làm bạn chán và thứ làm bạn mê | Phàn nàn và xin lỗi, lần 1 | Môi trường và năng lượng | Cụm cuối nhiều âm |  |
| 29 | 19/7 đến 25/7 | Câu rút gọn với -ing và -ed | Một món ăn và cách nấu | Phàn nàn và xin lỗi, lần 2 | Tin kinh doanh | what do you |  |
| 30 | 26/7 đến 1/8 | Each, every, other, another | Đồng nghiệp, mỗi người một kiểu | Cho xem bản demo, lần 1 | Yêu cầu và phạm vi dự án | l cuối | Đề thử |
| 31 | 2/8 đến 8/8 | Kể lại lời người khác | Kể lại một cuộc họp | Cho xem bản demo, lần 2 | Giao diện | let me, give me |  |
| 32 | 9/8 đến 15/8 | Quá khứ đơn hay hiện tại hoàn thành | Kinh nghiệm làm việc tới giờ | Không đồng ý mà vẫn lịch sự, lần 1 | Cơ sở dữ liệu | r và l |  |
| 33 | 16/8 đến 22/8 | **Tuần đệm:** học lại bài yếu nhất | Đề nói lại đề bí nhiều nhất | Tình huống yếu nhất | Không thêm thẻ mới | Âm yếu nhất |  |
| 34 | 23/8 đến 29/8 | Will, going to hay đang làm | Muốn làm gì trong 2 năm tới | Không đồng ý mà vẫn lịch sự, lần 2 | API và máy chủ | him, her | Đề thử |
| 35 | 30/8 đến 5/9 | A, the hay không có gì | Một món đồ không thể thiếu | Góp ý và nhận góp ý code, lần 1 | Lỗi và gỡ lỗi | i dài, i ngắn |  |
| 36 | 6/9 đến 12/9 | To cộng động từ hay -ing | Điều muốn bắt đầu và điều muốn bỏ | Góp ý và nhận góp ý code, lần 2 | Kiểm thử | and |  |
| 37 | 13/9 đến 19/9 | Must, have to hay should | Quy định ở công ty | Phỏng vấn nhân sự, lần 1 | Đưa lên chạy thật | e và a |  |
| 38 | 20/9 đến 26/9 | Hỏi thẳng hay hỏi vòng | Hỏi thông tin về một công việc | Phỏng vấn nhân sự, lần 2 | Git và review code | can và can't |  |
| 39 | 27/9 đến 3/10 | If thật hay if tưởng tượng | Nếu có 6 tháng rảnh | Kể về một dự án khi phỏng vấn, lần 1 | Hiệu năng và bảo mật | u dài, u ngắn | Đề thật, cửa 3 |

### Chặng 4: ôn thi

| Tuần | Ngày | Ngữ pháp | Đề nói | Tình huống | Chủ đề từ | Âm | Mốc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 40 | 4/10 đến 10/10 | Chủ động hay bị động khi báo việc | Quy trình đưa code lên thật | Kể về một dự án khi phỏng vấn, lần 2 | Ôn chủ đề 1 đến 5 | of |  |
| 41 | 11/10 đến 17/10 | Who, which, that, khi nào bỏ được | Công cụ dùng hằng ngày | Ước lượng công việc và thương lượng phạm vi, lần 1 | Ôn chủ đề 6 đến 10 | Trọng âm hai âm tiết | Đề thật |
| 42 | 18/10 đến 24/10 | But, however, although, despite | Vì sao chọn công nghệ này mà không chọn cái kia | Ước lượng công việc và thương lượng phạm vi, lần 2 | Ôn chủ đề 11 đến 15 | for | Đề thật, cửa 4 |
| 43 | 25/10 đến 31/10 | Tính từ hay trạng từ | Một người làm việc giỏi | Xử lý sự cố khi web sập, lần 1 | Ôn chủ đề 16 đến 20 | Trọng âm từ dài | Đề thật |
| 44 | 1/11 đến 7/11 | **Tuần đệm:** học lại bài yếu nhất | Đề nói lại đề bí nhiều nhất | Tình huống yếu nhất | Không thêm thẻ mới | Âm yếu nhất | Đề thật |
| 45 | 8/11 đến 14/11 | Chủ ngữ dài thì động từ chia sao | Đọc một biểu đồ, một báo cáo | Xử lý sự cố khi web sập, lần 2 | Ôn chủ đề 21 đến 26 | to | Đề thật cuối |
| 46 | 15/11 đến 21/11 | Chỉ xem Sổ lỗi | Nói nhẹ 10 phút mỗi ngày |  | Không thêm thẻ mới |  | **Thi thật** |

### Chặng 5: dùng thật

| Tuần | Ngày | Ngữ pháp | Đề nói | Tình huống | Chủ đề từ | Âm | Mốc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 47 | 22/11 đến 28/11 | Nhờ vả lịch sự với could, would | Nhờ người khác giúp | Phỏng vấn kỹ thuật, lần 1 | Phỏng vấn | t giữa hai nguyên âm |  |
| 48 | 29/11 đến 5/12 | Nói giảm với a bit, kind of, I'm not sure | Góp ý code cho đồng nghiệp | Phỏng vấn kỹ thuật, lần 2 | Kinh nghiệm và thành tích | Phụ âm nối nguyên âm | Nửa đề |
| 49 | 6/12 đến 12/12 | Đoán với might, probably, must be | Đoán nguyên nhân một lỗi | Dẫn một cuộc họp ngắn, lần 1 | Điểm mạnh, điểm yếu | Hai phụ âm chạm nhau |  |
| 50 | 13/12 đến 19/12 | Nối ý khi nói dài | Trình bày ngắn một ý tưởng | Dẫn một cuộc họp ngắn, lần 2 | Thương lượng | nt | Nửa đề |
| 51 | 20/12 đến 26/12 | Nhấn mạnh với what I like is | Vì sao nên nhận tôi | Thương lượng lương và ngày bắt đầu, lần 1 | Ý kiến và tranh luận | Từ dài bị rút |  |
| 52 | 27/12 đến 2/1 | Kể chuyện trộn nhiều thì | Nhìn lại năm 2027 | Thương lượng lương và ngày bắt đầu, lần 2 | Cảm xúc và kể chuyện | Ngắt theo cụm ý | Tổng kết năm |

## 30. Truyện: 52 tuần ở Quillport

Mỗi tập khớp với bài ngữ pháp, tình huống và chủ đề từ của tuần đó trong lịch ở mục 29. Cột cuối là dạng bài chính của tập, xem cách chơi ở mục 7.

### Mùa 1: người mới

Đơn hàng cứ tối thứ Sáu là biến mất. Không ai muốn nói tới.

| Tuần | Tập | Chuyện gì xảy ra | Bạn phải làm được | Dạng chính |
| --- | --- | --- | --- | --- |
| 1 | Ngày đầu, không có ghế | Bạn tới thì bàn trống, laptop chưa về, không ai nhớ hôm nay có người mới | Chào đủ 5 người, gom được ghế, laptop và thẻ ra vào trước 11 giờ | Đóng vai. Làm theo lời |
| 2 | Sơ đồ sai | Sơ đồ nhân sự in từ năm ngoái, ghi Sam là kế toán | Hỏi từng người làm gì, sửa lại sơ đồ cho đúng | Phản xạ 3 giây. Sửa bảng theo email |
| 3 | Ba việc trong một hơi thở | Priya giao ba việc trong 20 giây rồi chạy đi họp | Hỏi lại cho rõ, chốt việc nào trước, hạn nào | Truyền tin. Câu trả lời tìm câu hỏi |
| 4 | Gửi nhầm cả công ty | Bạn bấm trả lời tất cả, trong đó có câu chê cái ghế của Owen | Viết một email chữa cháy và xin lỗi đúng người | Một ý ba người đọc. Ghép email vỡ |
| 5 | Nghỉ Tết | Sam nhắn chúc Tết từ kho, kèm một câu đùa về cái ghế | Đọc cho vui |  |
| 6 | Nghỉ Tết | Maya gửi danh sách việc sau Tết, có một dòng lạ: Friday orders? | Đọc cho vui |  |
| 7 | Ba đơn hàng bốc hơi | Sáng thứ Hai ba khách gọi, đơn đặt hôm thứ Sáu không còn trong hệ thống | Đọc lời nhắn, lập bảng ai, đặt gì, gọi lại số nào | Săn thông tin. Bảng rời |
| 8 | Cuộc họp im lặng | Cả phòng né chuyện thứ Sáu, Owen nhìn xuống bàn | Nói chuyện phiếm cho bớt căng, rồi hỏi được một câu thật về hệ thống cũ | Câu kế tiếp. Hai mươi câu hỏi |
| 9 | Vụ án cái bánh | Bánh mời Mrs. Hale biến mất ngay trước khi bà tới | Tìm ra ai ăn, mua cái khác, đổi cái hộp bị móp | Vụ án. Đóng vai |
| 10 | Bữa tối với Mrs. Hale | Món ra nhầm, hoá đơn tính dư, khách thì không cười | Xử lý món sai và giữ được câu chuyện tới hết bữa | Rút ba lá. Đổi thời |
| 11 | Xe số 2 ở đâu | Xe chở 40 cái ghế đi nhầm sang Riverside | Hỏi đúng câu để tìm xe, rồi xin dời giờ giao | Hai mươi câu hỏi. Bảng rời |
| 12 | Thứ Sáu, 11 giờ đêm | Bạn ở lại canh. Đúng 11 giờ, một đoạn code cũ của Owen xoá đơn chưa trả tiền, và xoá nhầm cả đơn đã trả | Đọc nhật ký hệ thống, kể lại chuyện vừa thấy. **Chọn:** báo Maya ngay, hay nói riêng với Owen trước | Dòng thời gian. Báo tiến độ từ việc thật |

### Mùa 2: khách lớn

Mrs. Hale thuê Quillport lo hội nghị ba ngày ở Port Ellery. Bạn thành người bà gọi mỗi khi có chuyện.

| Tuần | Tập | Chuyện gì xảy ra | Bạn phải làm được | Dạng chính |
| --- | --- | --- | --- | --- |
| 13 | Tiền trừ hai lần | Bản vá của bạn làm 12 khách bị trừ tiền hai lần | Sáng nào cũng báo tiến độ dù chưa có lời giải, hẹn được ngày ngân hàng trả lại tiền | Báo tiến độ từ việc thật. Săn thông tin |
| 14 | Chuyến bay 6 giờ sáng | Bay tới Port Ellery lo hội nghị của Mrs. Hale, chuyến bay bị huỷ lúc đang xếp hàng | Đổi chuyến, kể lại cho Maya lúc đó mọi người đang làm gì | Kể ngược. Dòng thời gian |
| 15 | Khách sạn không có tên bạn | Khách sạn đã nhận tiền mà không tìm thấy đặt phòng | Lấy được hai phòng, nhờ Maya gửi lại xác nhận | Thương lượng. Đọc rồi quyết |
| 16 | Cần 10 người trước thứ Sáu | Đội dựng sân khấu bỏ việc | Viết tin tuyển, phỏng vấn ba người, loại người nói dối | Phỏng vấn ngược. Một chữ đổi nghĩa |
| 17 | Một giờ để dạy 10 người | 10 người mới, chưa ai từng dựng lều | Chỉ từng bước bằng lời, để lại lời nhắn cho ca sau | Đồng nghiệp từng chữ. Bạn là thầy |
| 18 | Tiền làm thêm giờ | Cả đội hỏi vì sao chưa có tiền làm thêm | Đọc quy định, trả lời cho công bằng, nhắn cho kế toán | Đúng sai không nói. Năm lần vì sao |
| 19 | Đặc biệt: kẹt trong kho | Cửa kho khoá ngoài, điện thoại còn 1%, Sam thì đói | Mở 5 ổ khoá, mỗi ổ là một lỗi yếu nhất của bạn | Phòng kín |
| 20 | Quảng cáo nói quá | Quảng cáo hứa giao trong 10 phút | Giải thích cho Priya vì sao web không làm được vậy, đưa ra câu khác hay hơn | Bán món dở. Giải thích code |
| 21 | Sân khấu A hay B | Mrs. Hale vẽ sân khấu lên khăn giấy | Dựng lại bằng lời, so hai phương án, thuyết phục được bà | Ra lệnh dựng màn hình. Đứng về phía sai |
| 22 | 2.000 bảng tên in sai | Xưởng in đổi chỗ họ và tên | Tìm chỗ lệch giữa file và bản in, hỏi có kịp in lại không | Tìm mâu thuẫn. Năm lần vì sao |
| 23 | Mất điện lúc 3 giờ | Đang phát biểu thì cả hội trường tối om | Làm theo sổ tay bảo trì để bật lại, báo tin cho khách | Làm theo lời. Truyền tin |
| 24 | Hội trường đòi lại sớm | Chủ nhà muốn lấy lại chỗ trước hạn ba tiếng | Đọc hợp đồng thuê, xin giữ thêm ba giờ | Tô bằng chứng. Thương lượng |
| 25 | Điều khoản số 9 | Hợp đồng ghi trễ một ngày phạt 5% | Tìm điều khoản có lợi cho mình, xin lùi hạn phạt | Tìm mâu thuẫn. Email phải được việc |
| 26 | Sam trẹo chân | Cái thang Leo dựng bị lệch, Sam phải ở lại thêm một đêm | Kể lại cho phòng khám chuyện đã xảy ra, đặt thêm phòng. **Chọn:** chỉ nói Leo dựng sai, hay kể luôn là bạn thấy thang lệch mà không nhắc | Dòng thời gian. Người phiên dịch |

### Mùa 3: người mua

Norvane, công ty lớn gấp trăm lần, muốn mua Quillport. Mỗi người trong phòng muốn một điều khác nhau.

| Tuần | Tập | Chuyện gì xảy ra | Bạn phải làm được | Dạng chính |
| --- | --- | --- | --- | --- |
| 27 | Nếu hôm đó | Hãng bảo hiểm gửi 6 câu hỏi về cái thang | Trả lời đủ, không nói hớ, không nói dối | Nối hai câu. Đúng sai không nói |
| 28 | 10.000 cái ly nhựa | Khách đăng bài chê Quillport xả rác | Trả lời người đang giận, đưa ra hai cách giảm rác | Một ý ba người đọc. Đứng về phía sai |
| 29 | Bài báo lạ | Báo viết Norvane sắp mua Quillport. Không ai trong phòng biết | Tách tin thật với tin đồn, hỏi Maya mà không gây hoảng | Đúng sai không nói. Tô bằng chứng |
| 30 | Mr. Pike ghé chơi | Người của Norvane muốn xem bản demo sáng mai | Chốt với Priya làm gì, bỏ gì trong một đêm | Người nghe khó tính. Đọc yêu cầu chọn code |
| 31 | Demo đứng hình | Trang trắng xoá trước mặt Mr. Pike | Nói tiếp hai phút khi web không chạy, rồi kể lại cho Owen ông ấy đã hỏi gì | Một phút không ngừng. Truyền tin |
| 32 | Dữ liệu của ai | Mr. Pike xin danh sách khách hàng trước khi ký | Từ chối lịch sự, nêu được ba lý do | Toà án. Thương lượng |
| 33 | Đặc biệt: một ngày làm Owen | Đổi vai. Bạn là Owen, đêm qua ngủ ba tiếng | Viết góp ý cụt lủn đúng giọng Owen, rồi viết lại cho tử tế | Ai viết câu này. Thang lịch sự |
| 34 | Owen và Priya cãi nhau | Một người muốn viết lại hết, một người muốn xong trước thứ Sáu | Dịch ý người này cho người kia hiểu, đề nghị cách ở giữa | Người phiên dịch. Câu kế tiếp |
| 35 | 14 góp ý của Owen | Owen soi code của bạn, câu nào cũng đúng một nửa | Nhận 10 góp ý, cãi 2, hỏi lại 2 | Trả lời chat. Đọc yêu cầu chọn code |
| 36 | Leo đưa code chưa chạy thử | Trang thanh toán sập 20 phút | Góp ý để Leo sửa được mà không nản | Bạn là thầy. Thang lịch sự |
| 37 | 20 điều luật mới | Norvane gửi nội quy, điều nào cũng viết hoa | Hỏi điều nào bắt buộc, điều nào chỉ nên. Trả lời một người nhân sự gọi riêng | Làm theo lời. Phản xạ 3 giây |
| 38 | Cuộc gọi riêng | Norvane muốn phỏng vấn bạn, dặn đừng nói với ai | Hỏi vòng được 5 điều về công việc mà không hứa gì | Câu trả lời tìm câu hỏi. Phỏng vấn ngược |
| 39 | Bỏ phiếu | Mỗi người một phiếu. Đang 7 phiếu bán, 6 phiếu không, hoà là không bán, còn mỗi bạn | Kể dự án bạn tự hào nhất trong ba phút trước cả công ty. **Chọn:** bán hay không bán | Kể hai lần. Đứng về phía sai |

### Mùa 4: bảy tuần kiểm toán

Trúng mùa ôn thi, nên tập nào cũng ngắn, nhiều giấy tờ, đọc dưới đồng hồ, y như Part 7.

| Tuần | Tập | Chuyện gì xảy ra | Bạn phải làm được | Dạng chính |
| --- | --- | --- | --- | --- |
| 40 | 40 tập giấy | Đoàn kiểm toán tới, việc gì cũng phải có giấy | Đọc 5 tài liệu trong 15 phút, trả lời 10 câu | Săn thông tin. Câu hỏi kiểu thi |
| 41 | Ba hoá đơn, một sự thật | Có một khoản bị tính hai lần | Ghép hoá đơn, email và lịch giao để tìm ra | Tìm mâu thuẫn. Tô bằng chứng |
| 42 | Từ chối cho khéo | Đoàn kiểm toán muốn cả nhóm làm Chủ Nhật | Viết thư từ chối mà vẫn giữ được thiện cảm | Ghép email vỡ. Cắt câu |
| 43 | Sập đúng giờ cao điểm | 200 đơn kẹt lại | Gửi ba bản tin ngắn trong 10 phút cho ba nhóm người | Một ý ba người đọc. Đặt cược |
| 44 | Đặc biệt: đấu với ngày đầu | Chơi lại tập 1, đúng những câu hồi tháng 1 | Xong nhanh hơn, bí ít hơn bản cũ | Đấu với mình tháng trước. Sinh tồn |
| 45 | Bản báo cáo cuối | Maya cần 5 câu kết luận trước 5 giờ | Đọc bảng số, viết 5 câu không sai chủ ngữ và động từ | Xếp từ thành câu. Nói cách khác |
| 46 | Tin nhắn trước giờ thi | Mỗi người ở Quillport gửi bạn một câu | Đọc rồi đi ngủ sớm |  |

### Mùa 5: lựa chọn

Ba lời mời trên bàn. Đi, ở, hay mở tiệm riêng.

| Tuần | Tập | Chuyện gì xảy ra | Bạn phải làm được | Dạng chính |
| --- | --- | --- | --- | --- |
| 47 | Ba lời mời | Ở lại làm trưởng nhóm, sang Norvane, hay mở tiệm riêng với Leo | Nhờ ba người cho lời khuyên, hỏi lại tới khi rõ lý do | Năm lần vì sao. Đọc rồi quyết |
| 48 | 30 phút với người lạ | Phỏng vấn kỹ thuật, câu thứ ba bạn không biết | Nghĩ thành tiếng, nhận là không biết mà vẫn ghi điểm | Giải thích code. Phản xạ 3 giây |
| 49 | Đoạn code cũ thức dậy | Thứ Sáu, 11 giờ đêm, đơn hàng lại biến mất | Dẫn cả nhóm đoán nguyên nhân, loại từng cái | Hai mươi câu hỏi. Vụ án |
| 50 | Cuộc họp của bạn | 5 việc, 15 phút, Priya đã nói sang chuyện khác | Giữ cuộc họp đúng giờ, ai về cũng biết mình làm gì | Truyền tin. Ghi chú thành câu |
| 51 | Con số trên giấy | Lời mời ghi lương thấp hơn bạn nghĩ | Thương lượng lương và ngày bắt đầu | Thương lượng. Email phải được việc |
| 52 | Đêm cuối năm ở kho | Cả công ty ngồi trên đúng 40 cái ghế từng đi lạc | Kể lại một năm trong 5 phút, trả lời ba câu từ mọi người. Kết truyện theo ba lần bạn đã chọn | Kể hai lần. Hai thật một dối |

### Bốn cái kết

| Kết | Tới khi |
| --- | --- |
| Trưởng nhóm của Quillport | Tuần 39 không bán. Tuần 12 bạn báo Maya ngay thì Maya đề cử bạn, nói riêng với Owen trước thì chính Owen đề cử |
| Người của Norvane | Tuần 39 bán, và tuần 51 bạn thương lượng được con số |
| Tiệm của bạn và Leo | Tuần 26 bạn nhận phần lỗi của mình, không đổ hết cho Leo |
| Người tự do | Từ chối cả ba, và nói được vì sao trong 5 phút |

Có thể đạt hơn một điều kiện. Khi đó tuần 47 bạn tự chọn, và phải nói lý do bằng tiếng Anh.

## 31. Bài để rút

### Rút ba lá: 8.000 cách ghép

Bốc một vai, một chỗ, một rắc rối, rồi nói một phút.

| Vai | Chỗ | Rắc rối |
| --- | --- | --- |
| a hotel receptionist | in an elevator | the power is out |
| a taxi driver | in the office at 2 a.m. | you sent the message to the wrong person |
| a new intern | on a boat | the payment didn't go through |
| a landlord | in a bank | someone took your bag |
| a flight attendant | at a wedding | you forgot the client's name |
| a restaurant owner | on a crowded bus | two people have the same ticket |
| a security guard | in a server room | the microphone is still on |
| a doctor | at the airport gate | the price on the screen is wrong |
| a wedding planner | in a hospital waiting room | it's raining inside |
| a truck driver | on a video call | the meeting started an hour ago |
| a bank clerk | at a night market | nobody ordered this food |
| a news reporter | in a hotel lobby | the door won't open |
| a game developer | on a rooftop | a baby won't stop crying |
| a school teacher | at a job fair | your phone has 1% battery |
| a museum guide | in a library | the wrong cake arrived |
| a noisy neighbor | at a gas station | your boss is standing behind you |
| a famous singer | in a warehouse | the map is upside down |
| a customer with a broken laptop | at a school | you must apologize, but it wasn't your fault |
| a boss on his last day | in a coffee shop | the website shows yesterday's orders |
| a robot learning to be polite | in a museum | you can only use five-word sentences |

### Cấm nói: 40 từ đầu tiên

| Từ | Cấm nói | Từ | Cấm nói |
| --- | --- | --- | --- |
| **database** | data, store, table, SQL | **bug** | error, problem, fix, code |
| **password** | secret, log in, account, letters | **server** | computer, host, website, run |
| **browser** | internet, web, open, page | **cache** | save, fast, memory, clear |
| **deadline** | date, finish, late, time | **meeting** | talk, people, room, discuss |
| **laptop** | computer, screen, keyboard, carry | **update** | new, version, install, change |
| **button** | click, press, screen, push | **search** | find, look, type, internet |
| **backup** | copy, save, lose, file | **deploy** | live, release, server, push |
| **developer** | code, program, computer, write | **invoice** | pay, money, bill, paper |
| **salary** | money, month, pay, job | **resume** | job, experience, apply, paper |
| **elevator** | up, down, floor, building | **receptionist** | desk, hotel, phone, welcome |
| **contract** | sign, paper, agree, law | **discount** | price, cheap, percent, sale |
| **warehouse** | store, big, boxes, building | **refund** | money, back, return, pay |
| **delivery** | send, bring, box, driver | **break** | rest, coffee, work, lunch |
| **interview** | job, question, answer, boss | **umbrella** | rain, wet, hold, open |
| **traffic** | cars, road, slow, jam | **neighbor** | house, next, live, door |
| **wedding** | marry, love, dress, party | **birthday** | year, cake, born, party |
| **mirror** | look, face, glass, see | **alarm** | wake, morning, clock, sound |
| **bridge** | river, cross, over, water | **passport** | travel, country, airport, photo |
| **noodle** | eat, long, soup, rice | **allergy** | sick, food, body, sneeze |
| **nap** | sleep, afternoon, short, tired | **gossip** | talk, people, secret, about |

Từ mới trong thẻ của bạn cũng tự thành bài Cấm nói, từ cấm lấy từ các cụm hay đi cùng.

### Đứng về phía sai: 20 câu để cãi

1. Meetings should be longer.
2. Every office needs a cat.
3. Passwords should be short and easy.
4. Nobody should work on Tuesdays.
5. Lunch should come before breakfast.
6. Paper is better than computers.
7. Code never needs comments.
8. Everyone should use the same font for life.
9. Phones should work for only one hour a day.
10. Rain is better than sun.
11. Being late is a good habit.
12. Emails should be written by hand.
13. Tabs and spaces should both be illegal.
14. Children should choose the next boss.
15. Every website should be black and white.
16. Weekends are too long.
17. It's better to never read the instructions.
18. The customer is always wrong.
19. Elevators make people lazy and should be banned.
20. Bugs are actually features.

### Bán món dở: 15 món

An umbrella with a hole, a chair with three legs, a phone that only calls your mother, a clock that runs backwards, one left shoe, a map of the wrong city, a pen that writes in white, an alarm that rings at random, a laptop with no letter E, a book with the last page missing, a very slow car, a hat that is too big for everyone, sunglasses for the night, a bag with no bottom, a silent doorbell.

### Cuốn sách về tôi: 120 câu hỏi

Mỗi tuần hai đến ba câu, vào tối nào rảnh, viết hoặc nói 3 đến 6 câu trả lời. Cuối năm web ghép lại thành một cuốn khoảng 5.000 từ tiếng Anh do chính bạn viết, in ra được. Câu trả lời cũ được hỏi lại sau 30 ngày để bạn tự thấy mình viết khác đi thế nào. Câu nào riêng tư thì bấm **Chỉ lưu ở máy,** câu đó không gửi cho AI.

**Tháng 1**

1. What is on your desk right now?
2. What do you do first when you wake up?
3. Who do you talk to most often?
4. What is your favorite place to eat near home?
5. What do people always ask you for help with?
6. What sound do you hear every day?
7. What do you never leave home without?
8. How do you get to work?
9. What makes a day a good day for you?
10. What do you want to be able to say in English by March?

**Tháng 2**

1. What does your family do before Tet?
2. What food is always on the table at Tet?
3. Who is the funniest person in your family?
4. Is there a room you love at home?
5. How much money do you spend on a normal day?
6. What is there on your street?
7. What do you and your best friend do together?
8. What small thing makes you happy?
9. What would you show a visitor in your hometown?
10. Is there anything you never share?

**Tháng 3**

1. What did you do last weekend?
2. When did you last laugh really hard?
3. What was your first computer like?
4. Who taught you something important?
5. What did you want to be when you were ten?
6. What was the best meal you had this month?
7. When were you last lost?
8. What did you break and never tell anyone about?
9. What was your first day at work like?
10. What bug kept you awake?

**Tháng 4**

1. What were you doing at this time yesterday?
2. Where have you never been but want to go?
3. What have you built that you are proud of?
4. What did you use to believe as a child?
5. What have you learned this year so far?
6. Who have you not talked to for a long time?
7. What were you thinking about on the way home?
8. What did you use to eat every day?
9. How long have you known your closest friend?
10. What has changed on your street?

**Tháng 5**

1. What do you want to stop doing?
2. What should every new developer know?
3. What can you cook without a recipe?
4. What do you avoid doing at work?
5. What should schools teach but don't?
6. What are you better at than last year?
7. What do you enjoy doing alone?
8. What can't you say no to?
9. What do you have to finish this week?
10. What do you keep forgetting to do?

**Tháng 6**

1. What do you rarely do but should do more?
2. Which is better for you, morning or night?
3. What is the most useful thing you own?
4. What is expensive but worth it?
5. Why did you choose your job?
6. What do you never have enough time for?
7. What is harder than people think?
8. Which app do you open too often?
9. What is the kindest thing someone did for you?
10. Halfway through the year, what has gone well?

**Tháng 7**

1. What did you do even though you were scared?
2. Who changed how you think?
3. What should be invented next?
4. What will you do if it rains this weekend?
5. What rule makes no sense to you?
6. What was given to you that you still keep?
7. What place feels like home?
8. If you had one more hour each day, how would you use it?
9. What is made in your hometown?
10. What do you do when you can't sleep?

**Tháng 8**

1. What bores you that everyone else loves?
2. What is the best advice someone gave you?
3. What surprised you this month?
4. How are you and your friends different from each other?
5. What did a teacher say that you still remember?
6. What makes a conversation interesting?
7. What do people get wrong about programmers?
8. What does everyone on your team agree on?
9. What was the most confusing thing you read this week?
10. What would your friends say about you?

**Tháng 9**

1. If you had six free months, what would you do?
2. What have you changed your mind about?
3. What must never happen in a meeting?
4. If you could redo one day, which one would it be?
5. What do you know now that you didn't know in January?
6. What would you do if you were the boss for a week?
7. What promise did you keep?
8. If your laptop could talk, what would it say?
9. What should people stop apologizing for?
10. What have you finished that took a long time?

**Tháng 10**

1. How do you stay calm before a test?
2. What is the best way to rest?
3. What mistake did you finally stop making?
4. What did you read today?
5. What was the hardest question you answered this week?
6. What do you do in the last ten minutes of a test?
7. Who will you tell first when you pass?
8. What helps you focus?
9. What did you do well today?
10. What are you looking forward to after the exam?

**Tháng 11**

1. How did the exam day go?
2. What would you tell yourself on January 4?
3. What kind of boss would you like to have?
4. Could you live in another country? Why or why not?
5. Why should a company hire you?
6. What interview question are you afraid of?
7. What failure are you glad about?
8. What is the best team you have been part of?
9. What do you want more of in your life?
10. What might surprise people about your job?

**Tháng 12**

1. What was the best day of this year?
2. What was the hardest week, and how did you get through it?
3. Who helped you the most this year?
4. What can you say in English now that you couldn't say in January?
5. What do you want to leave behind in 2027?
6. What was your funniest mistake in English?
7. What did you learn about yourself?
8. What tradition do you want to start?
9. What will you build next year?
10. How does this book end?

## 32. Danh sách 46 bài ngữ pháp

### Vòng 1: 28 bài gốc

| Số | Bài | Có sẵn trong kho | Trọng điểm | Bẫy Part 5 |
| --- | --- | --- | --- | --- |
| 1 | Từ loại và bốn quy tắc gốc | Có | Danh, động, tính, trạng từ đứng ở đâu | decide, decision, decisive, decisively |
| 2 | To be và hiện tại đơn | Có | I am, I work, không dùng cả hai | I am work |
| 3 | He/she thêm s, phủ định, câu hỏi | Có | does, doesn't thì động từ hết s | The manager, along with staff, attends |
| 4 | Đại từ: I, me, my, mine | Có | Làm chủ, làm đích, sở hữu | himself, his own, him |
| 5 | There is, số nhiều, a và the | Có | Đếm được, không đếm được | equipment, information không thêm s |
| 6 | Some, any, much, many | Có | Câu hỏi, phủ định, số lượng | a few, few, a little, little |
| 7 | Quá khứ đơn | Có | Động từ bất quy tắc hay gặp | yesterday, ago, last thì dùng quá khứ |
| 8 | Quá khứ phủ định, câu hỏi, in on at | Có | didn't cộng động từ gốc | in March, on Monday, at noon |
| 9 | Câu hỏi với what, where, when, why, how | Có | Đảo trợ động từ | whose và who's |
| 10 | Hiện tại tiếp diễn, will, going to | Có | Đang làm và sắp làm | by the time, currently |
| 11 | Giới từ chỉ nơi chốn | Có | in, on, at, next to, across from | at the front desk, on the shelf |
| 12 | Quá khứ tiếp diễn | Có | Đang làm thì chuyện khác xảy ra | while và during |
| 13 | Hiện tại hoàn thành | Có | Tới giờ đã làm, chưa làm | since, for, already, yet |
| 14 | Used to | Có | Trước hay làm, giờ thôi | used to do và be used to doing |
| 15 | Want to, enjoy cộng -ing | Có | Hai động từ đi liền nhau | look forward to doing |
| 16 | Can, should, have to, good at | Có | Sau đó là động từ gốc | must be submitted |
| 17 | Từ chỉ mức thường xuyên | Có | always, usually đứng trước động từ | rarely, seldom đã mang nghĩa phủ định |
| 18 | So sánh | Có | -er, more, as as | much more, by far the most |
| 19 | Too và enough | Có | too trước, enough sau tính từ | enough time, big enough |
| 20 | Because, so, to | Có | Nêu lý do và mục đích | so that, in order to |
| 21 | Although hay despite, because hay because of | **Viết thêm** | Theo sau là câu hay danh từ | despite the delay, although it was late |
| 22 | Who và that | Có | Ghép hai câu làm một | who, whose, which |
| 23 | Câu bị động | Có | be cộng động từ dạng ba | has been approved, will be sent |
| 24 | Câu với if | Có | if hiện tại, will ở vế kia | unless, provided that |
| 25 | Interested hay interesting | **Viết thêm** | Người cảm thấy, vật gây ra | satisfied customers, a promising result |
| 26 | Câu rút gọn với -ing và -ed | **Viết thêm** | Bỏ who is, which was | the report submitted by, people working in |
| 27 | Each, every, other, another | **Viết thêm** | Số ít hay số nhiều đi sau | each of the, another two weeks |
| 28 | Kể lại lời người khác | Có | said that, asked if | told me, said to me |

### Vòng 2: 12 cặp dễ nhầm

| Số | Bài | Phân biệt nhờ |
| --- | --- | --- |
| 29 | Quá khứ đơn hay hiện tại hoàn thành | Có mốc thời gian rõ hay không |
| 30 | Will, going to hay đang làm | Quyết ngay, đã định, đã hẹn |
| 31 | A, the hay không có gì | Nhắc lần đầu, đã biết, nói chung |
| 32 | To cộng động từ hay -ing | stop to do và stop doing |
| 33 | Must, have to hay should | Bắt buộc, bên ngoài buộc, lời khuyên |
| 34 | Hỏi thẳng hay hỏi vòng | Could you tell me where it is |
| 35 | If thật hay if tưởng tượng | If I have và if I had |
| 36 | Chủ động hay bị động khi báo việc | Nói người làm hay nói việc |
| 37 | Who, which, that, khi nào bỏ được | The tool I use |
| 38 | But, however, although, despite | Dấu câu và thứ đi sau |
| 39 | Tính từ hay trạng từ | hard và hardly, good và well |
| 40 | Chủ ngữ dài thì động từ chia sao | The list of items is |

### Vòng 3: 6 bài nói cho khéo

| Số | Bài | Mẫu |
| --- | --- | --- |
| 41 | Nhờ vả lịch sự với could, would | Would you mind, Could you possibly |
| 42 | Nói giảm với a bit, kind of, I'm not sure | It might be a bit hard to read |
| 43 | Đoán với might, probably, must be | It must be the cache |
| 44 | Nối ý khi nói dài | First, the thing is, on the other hand |
| 45 | Nhấn mạnh với what I like is | What I'm good at is |
| 46 | Kể chuyện trộn nhiều thì | I was working, then, since then |

## 33. Đề nói

46 đề nằm trong lịch ở mục 29: 15 đề đang có, 5 đề dự phòng của repo và 26 đề mới, đặt cạnh bài ngữ pháp dễ dùng tới nhất. Mỗi đề có đủ sáu thứ:

1. Năm câu hỏi gợi ý, từ dễ tới khó.
2. Khung câu cho nấc 1.
3. Ba từ khoá cho nấc 2.
4. Hai câu hỏi vặn cho nấc 3.
5. Một bài mẫu 80 đến 120 từ, dùng đúng điểm ngữ pháp của tuần, viết theo chuyện của bạn sau lần nói đầu.
6. Tám cụm từ thành thẻ.

**Nói lại đề cũ:** hai tuần sau, tám tuần sau và cuối năm, để thấy câu chuyện dài ra và ít bí hơn.

**Độ dài:** chặng 1 nói 1 phút, chặng 2 nói 2 phút, chặng 3 trở đi 3 phút.

## 34. Tình huống và khung câu

23 tình huống, mỗi tình huống 6 khung, dùng cho hai tập Quillport liền nhau. Chỗ trống đổi mỗi lần ôn nên không học vẹt được.

| Số | Tình huống | Khung câu |
| --- | --- | --- |
| 1 | Chào hỏi, giới thiệu buổi đầu | Hi, I'm (...), I work on (...)<br>Nice to meet you, I've heard about (...)<br>I joined the team (...) ago<br>I mainly work with (...)<br>What do you work on?<br>Let me know if you need (...) |
| 2 | Hỏi lại khi nghe không kịp | Sorry, could you say that again?<br>Could you speak a bit more slowly?<br>What do you mean by (...)?<br>So you mean (...), right?<br>I got the first part, but not (...)<br>Could you type that in the chat? |
| 3 | Nói chuyện phiếm trước giờ họp | How was your weekend?<br>I ended up (...) all day<br>Have you tried (...)?<br>It's been really (...) lately<br>Same here, I also (...)<br>Anyway, shall we start? |
| 4 | Gọi đồ ăn, mua đồ, trả hàng | Could I get (...), please?<br>Does it come with (...)?<br>I'm just looking, thanks<br>Do you have this in (...)?<br>I'd like to return this because (...)<br>Can I pay by (...)? |
| 5 | Hẹn giờ, đổi giờ họp | Are you free on (...)?<br>Does (...) work for you?<br>I'm afraid I can't make it on (...)<br>Could we move it to (...)?<br>How about (...) instead?<br>I'll send you an invite for (...) |
| 6 | Báo tiến độ buổi sáng | Yesterday I finished (...)<br>Today I'm working on (...)<br>I'm about (...) percent done<br>I'm still waiting for (...)<br>I'm stuck on (...)<br>I should be done by (...) |
| 7 | Nhờ giúp khi bị kẹt | Do you have a minute?<br>I'm trying to (...), but (...)<br>I've already tried (...)<br>Do you know why (...)?<br>Could you take a look at (...)?<br>That makes sense, let me try (...) |
| 8 | Gọi điện và để lại lời nhắn | Hello, this is (...) from (...)<br>May I speak to (...)?<br>I'm calling about (...)<br>Could you ask him to (...)?<br>My number is (...)<br>I'll call back at (...) |
| 9 | Giải thích một bug | When I click (...), (...) happens<br>It should (...), but instead it (...)<br>It only happens when (...)<br>I found out that (...)<br>The cause was (...)<br>I fixed it by (...) |
| 10 | Hỏi cho rõ yêu cầu | Just to make sure, (...)?<br>Should it (...) or (...)?<br>What should happen if (...)?<br>Who is going to use (...)?<br>Is (...) part of this task?<br>Let me repeat it back, (...) |
| 11 | Xin thêm thời gian | It's taking longer than (...)<br>I need (...) more days because (...)<br>I can finish (...) by (...)<br>Would it be OK if (...)?<br>If we skip (...), I can (...)<br>I'll keep you updated on (...) |
| 12 | Khách sạn, sân bay, đi lại | I have a reservation under (...)<br>Is breakfast included?<br>How do I get to (...)?<br>My flight was delayed until (...)<br>There's a problem with (...)<br>How long does it take to (...)? |
| 13 | Phàn nàn và xin lỗi | I'm sorry to bother you, but (...)<br>I ordered (...), but I got (...)<br>Could you check (...) for me?<br>I'm really sorry about (...)<br>It was my mistake, I (...)<br>I'll make sure (...) next time |
| 14 | Cho xem bản demo | Let me share my screen<br>Here you can see (...)<br>If I click here, it (...)<br>This part is not finished yet<br>The main change is (...)<br>Any questions so far? |
| 15 | Không đồng ý mà vẫn lịch sự | I see your point, but (...)<br>I'm not sure that (...)<br>My concern is (...)<br>What if we (...) instead?<br>I agree with (...), but not (...)<br>Can we try both and compare? |
| 16 | Góp ý và nhận góp ý code | Could we rename this to (...)?<br>I think this could break when (...)<br>Is there a reason for (...)?<br>Good catch, I'll fix (...)<br>I did it this way because (...)<br>Small suggestion, (...) |
| 17 | Phỏng vấn nhân sự | I've been working as (...) for (...)<br>I'm looking for (...)<br>What I enjoy most is (...)<br>One thing I'm improving is (...)<br>I left because I wanted (...)<br>Could you tell me more about (...)? |
| 18 | Kể về một dự án khi phỏng vấn | The goal was to (...)<br>I was responsible for (...)<br>The hardest part was (...)<br>We decided to (...) because (...)<br>As a result, (...)<br>If I did it again, I would (...) |
| 19 | Ước lượng công việc và thương lượng phạm vi | It depends on (...)<br>My rough estimate is (...)<br>That includes (...), but not (...)<br>The risk here is (...)<br>We could do (...) first and (...) later<br>What's the most important part? |
| 20 | Xử lý sự cố khi web sập | The site is down since (...)<br>Users can't (...) right now<br>We're looking into (...)<br>I'm going to roll back (...)<br>It's back to normal now<br>To prevent this, we'll (...) |
| 21 | Phỏng vấn kỹ thuật | Let me think for a second<br>As far as I know, (...)<br>The difference is that (...)<br>I'd use (...) when (...)<br>I haven't used (...), but I know (...)<br>One trade-off is (...) |
| 22 | Dẫn một cuộc họp ngắn | Thanks for joining, today we'll (...)<br>Let's start with (...)<br>What do you think, (...)?<br>Let's come back to that later<br>So we agreed to (...)<br>Who can take care of (...)? |
| 23 | Thương lượng lương và ngày bắt đầu | Based on my experience, I'm looking for (...)<br>Is there any room for (...)?<br>What does the package include?<br>Could I have until (...) to decide?<br>I can start from (...)<br>I'm happy to accept (...) |

**Ba mức khó cho cùng một tình huống:** người kia dễ chịu, người kia bận và nói nhanh, người kia không đồng ý.

**Câu cứu nguy, thuộc trước 31/1:**

- Let me think for a second.
- How do you say this in English?
- I don't know the exact word, but it's like (...).
- Let me put it another way.
- Sorry, I lost my train of thought.
- Could you give me an example?

## 35. Âm và nối âm

### 20 âm người Việt hay sai

| Số | Âm | Từ mẫu |
| --- | --- | --- |
| 1 | t, d cuối | late, made |
| 2 | s, z cuối | works, codes |
| 3 | k, g cuối | back, bug |
| 4 | ed cuối | worked, played, needed |
| 5 | p, b cuối | stop, job |
| 6 | f, v cuối | half, five |
| 7 | ch, j cuối | switch, page |
| 8 | th không rung | think, month |
| 9 | th rung | this, other |
| 10 | sh và s | she, see |
| 11 | Cụm đầu st, sp, sk | start, speak, skill |
| 12 | Cụm đầu tr, dr, pr | try, drive, project |
| 13 | Cụm cuối nhiều âm | asked, months, tasks |
| 14 | l cuối | all, file, people |
| 15 | r và l | right, light |
| 16 | i dài, i ngắn | sheep, ship |
| 17 | e và a | bed, bad |
| 18 | u dài, u ngắn | pool, pull |
| 19 | Trọng âm hai âm tiết | record, project khi là danh từ và động từ |
| 20 | Trọng âm từ dài | develop, development, technology |

### 26 chỗ nối và nuốt âm

Dùng để đối chiếu khi luyện nghe ở ngoài. Khi nói thì tự nhiên tới đâu dùng tới đó, không cần cố.

| Số | Viết là | Nghe thành |
| --- | --- | --- |
| 1 | want to | wanna |
| 2 | going to | gonna |
| 3 | have to | hafta |
| 4 | got to | gotta |
| 5 | should have | should've, nghe như shoulda |
| 6 | could have, would have | coulda, woulda |
| 7 | kind of | kinda |
| 8 | a lot of | a lotta |
| 9 | out of | outta |
| 10 | did you | didja |
| 11 | would you | wouldja |
| 12 | don't you | doncha |
| 13 | what do you | whaddaya |
| 14 | let me, give me | lemme, gimme |
| 15 | him, her | mất h, tell'im |
| 16 | and | chỉ còn n, rock'n roll |
| 17 | can và can't | can đọc lướt, can't có a rõ |
| 18 | of | chỉ còn ơ, cup o' tea |
| 19 | for | fer, đọc lướt |
| 20 | to | tơ, đọc lướt |
| 21 | t giữa hai nguyên âm | water, meeting nghe như d |
| 22 | Phụ âm nối nguyên âm | pick it up thành pi-ki-tup |
| 23 | Hai phụ âm chạm nhau | next time chỉ một t |
| 24 | nt | twenty, internet mất t |
| 25 | Từ dài bị rút | probably thành probly |
| 26 | Ngắt theo cụm ý | nghỉ giữa cụm, không nghỉ giữa từ |

### 14 cặp dễ lẫn khi nói

ship, sheep · bed, bad · pull, pool · cut, cat · walk, work · think, sink · they, day · she, see · right, light · price, prize · back, bag · coat, code · leaf, leave · plan, plant

## 36. 30 câu phỏng vấn

| Nhóm | Câu hỏi |
| --- | --- |
| Bản thân | Tell me about yourself.<br>Why did you choose web development?<br>What are your strengths?<br>What is one weakness you are working on?<br>Where do you see yourself in two years?<br>Why do you want to leave your current job?<br>Why do you want to work here?<br>How do you learn something new?<br>How do you handle stress and deadlines?<br>Do you have any questions for us? |
| Dự án và làm việc nhóm | Tell me about a project you are proud of.<br>What was your role in that project?<br>What was the hardest bug you fixed?<br>Tell me about a time you missed a deadline.<br>Tell me about a disagreement with a teammate.<br>How do you handle unclear requirements?<br>How do you review other people's code?<br>What would you do differently next time?<br>How do you estimate a task?<br>Tell me about feedback that changed how you work. |
| Kỹ thuật | What happens when you type a URL and press Enter?<br>How does Vue know when to update the page?<br>What is the difference between props and state?<br>How does a Laravel request go from route to response?<br>What is an N plus one query and how do you fix it?<br>When would you add a database index?<br>How do you keep a login secure?<br>What is the difference between GET and POST?<br>How do you make a slow page faster?<br>How do you use TypeScript in your daily work? |

**Lịch:** từ tuần 14 mỗi tuần hai câu, hết tuần 29 là đi hết một lượt. Sau đó trộn ngẫu nhiên.

## 37. Chủ đề từ vựng

| Nhóm | Chủ đề | Tuần |
| --- | --- | --- |
| TOEIC, 26 chủ đề | văn phòng và đồ dùng, con người và chức danh, lịch và cuộc hẹn, email và thư từ, điện thoại và lời nhắn, họp hành, mua sắm, nhà hàng, giao hàng và kho, hoá đơn và thanh toán, ngân hàng, đi lại và sân bay, khách sạn, tuyển dụng, đào tạo, lương và phúc lợi, quảng cáo, sự kiện và hội thảo, sản xuất, bảo trì và sửa chữa, nhà đất và thuê mặt bằng, hợp đồng, sức khoẻ, bảo hiểm, môi trường và năng lượng, tin kinh doanh | 1 đến 29 |
| Nghề IT, 9 chủ đề | yêu cầu và phạm vi dự án, giao diện, cơ sở dữ liệu, API và máy chủ, lỗi và gỡ lỗi, kiểm thử, đưa lên chạy thật, Git và review code, hiệu năng và bảo mật | 30 đến 39 |
| Ôn lại trước khi thi | 26 chủ đề TOEIC, mỗi tuần khoảng 5 | 40 đến 45 |
| Phỏng vấn và đời thường, 6 chủ đề | phỏng vấn, kinh nghiệm và thành tích, điểm mạnh, điểm yếu, thương lượng, ý kiến và tranh luận, cảm xúc và kể chuyện | 47 đến 52 |

Mức Vừa mỗi tuần 90 thẻ mới: khoảng 40 thẻ theo chủ đề, 35 thẻ từ đề sắp làm, 15 thẻ từ Sổ lỗi. Sổ lỗi có nhiều hơn thì lấy bớt phần chủ đề.

---

# E. Hệ thống

## 38. Lấy bài ở đâu

| Nguồn | Dùng cho | Quyền dùng |
| --- | --- | --- |
| 92 đề đã có trên máy, chỉ lấy chữ | Đọc, đóng vai, kể lại, phản xạ | Chỉ để trên máy và Drive riêng |
| Hai quyển ETS có file nghe | Nghe ở ngoài, đo. Nạp phần đọc và đáp án vào web | Chỉ để trên máy và Drive riêng |
| Đề web tự soạn | Luyện thêm, 8 đề đọc mỗi tháng | Của bạn |
| 15 đề nói, 24 thẻ ngữ pháp, 399 câu đang có | Phần nói, ngữ pháp | Của bạn, từ VOA và Tatoeba |
| [Bài chữ của VOA Learning English](https://learningenglish.voanews.com/p/6861.html) | Phòng đọc, câu ví dụ | Phạm vi công cộng, trừ bài của AP, Reuters, AFP |
| Danh sách từ NGSL, TSL, BSL, NAWL | Kho từ | Creative Commons, phải ghi nguồn |
| Docs và blog kỹ thuật bạn đang cần | Phòng đọc | Dán để tự đọc, không đăng lại |

Điều khoản của 990English cấm máy tự tải. Muốn thêm đề thì dùng đề tự soạn và sách mua, không cào tiếp nguồn này, và gỡ `papers.mjs` khỏi repo public.

## 39. Dữ liệu

### Bỏ ảnh và tiếng thì nhẹ tới đâu

Đã build web và đo bằng đề giả lập, máy tính giảm tốc 4 lần cho giống điện thoại:

| | Hiện nay, 92 đề có ảnh | Chỉ còn chữ, 190 đề | Chỉ còn chữ, và mở web chỉ đọc kết quả |
| --- | --- | --- | --- |
| Bộ nhớ sau khi mở | 298 MB | 137 MB | **15 MB** |
| Thời gian mở | 0,62 giây | 0,44 giây | **0,26 giây** |
| Đọc dữ liệu đề | 508 ms | 172 ms | **19 ms** |
| Lưu một đáp án | 12 ms | 5 ms | **1 ms** |
| Dữ liệu đề | 56 MB | 22 MB | 0,4 MB kết quả, 22 MB đề mở khi cần |

Vì vậy làm cả hai: bỏ ảnh và tiếng, và khi mở web chỉ đọc kết quả, đề nào làm thì mới mở đề đó. Kho có lớn gấp mấy lần thì web vẫn mở nhanh như cũ.

### Bốn loại dữ liệu

| Loại | Gồm | Cách giữ |
| --- | --- | --- |
| Nội dung | Đề, bài ngữ pháp, từ điển, mẫu câu, bài của các dạng, tập truyện, toàn là chữ | Chỉ đọc, xoá đi tải lại được |
| Việc đã làm | Mỗi câu trả lời, mỗi lần ôn, mỗi lỗi, mỗi chỗ bí | Chỉ ghi thêm, không sửa, không xoá |
| Kết quả tính ra | Bậc của từng điểm, ngày ôn thẻ, biểu đồ | Không lưu làm gốc, lúc nào cũng tính lại được |
| Tạm | Tiếng của bạn, bài đang làm dở | Tự dọn |

Nhờ tách như vậy, đổi cách tính bậc hay cách xếp lịch ôn giữa năm thì lịch sử cũ vẫn dùng được, không phải học lại.

**Mỗi việc đã làm ghi:** giờ, ngày, máy nào, điểm yếu nào, qua đọc, nói hay viết, có được nhắc không, đúng hay sai, mất mấy giây, nằm ở bài nào.

### Sau một năm nặng bao nhiêu

| Thứ | Cả năm |
| --- | --- |
| Việc đã làm | Khoảng 12 MB |
| Bản chữ các lần nói và bài viết | Khoảng 6 MB |
| Kho từ và ngữ pháp | Khoảng 12 MB |
| 190 đề đọc, lời thoại, lời giải | Khoảng 25 MB |
| Khoảng 4.000 bài cho các dạng, 52 tập truyện | Khoảng 3 MB |
| Tiếng của bạn | Gần như 0, xong là xoá |
| **Tổng** | **Khoảng 60 MB** |

**Giữ hết trên điện thoại,** không giới hạn số đề, số từ, số câu hay lịch sử. Tìm kiếm, tự trộn đề và ôn câu cũ chạy được cả khi mất mạng.

## 40. Quy tắc cho app nhẹ và bền

Đây là phần nguyên tắc. Cách làm cụ thể nằm ở phần F, từ mục 47.

1. **Kho lớn tuỳ ý, nhưng mở app chỉ đọc phần của hôm nay.** Các màn khác mở tới đâu đọc tới đó. Đây là điều duy nhất phải giữ khi thêm nội dung.
2. **Mốc phải giữ:** mở dưới 1 giây, bấm đáp án phản hồi ngay, bộ nhớ dưới 50 MB. Mỗi lần ra bản mới đo lại bằng bộ 190 đề giả lập.
3. **AI làm trước, không làm lúc học.** Lời giải, thẻ, khung câu, truyện, đề mới đều soạn sẵn.
4. **Mất mạng vẫn học.** Đề, thẻ, ngữ pháp, đọc chạy hết. Bài nói và bài viết xếp hàng, có mạng thì chấm.
5. **Đang làm dở mà tắt máy** thì mở lại đúng chỗ đó, kể cả đang nói.
6. **Không nhồi mọi thứ vào một chỗ.** Mỗi phòng tự lo việc của mình, xong thì trả kết quả về Sổ lỗi. File trạng thái chung hiện đã hơn 1.200 dòng, không thêm nữa, cách tách ở mục 58.
7. **Đổi cấu trúc dữ liệu** thì luôn tự lưu một bản sao trước, có đường quay lại bản cũ.
8. **Test tự động** cho sáu thứ sai là hỏng cả năm, kể ở mục 57. Thêm một test đi hết một buổi học, và mỗi dạng bài có ba bài mẫu tự chạy.
9. **Dạng bài là dữ liệu, không phải màn hình.** Thêm dạng mới mà phải viết thêm khung thì dừng lại nghĩ xem có đáng không.
10. **Không file tiếng, không ảnh trong nội dung.** Cần đọc mẫu thì dùng giọng có sẵn trong máy. Bảng biểu viết bằng chữ.

## 41. AI miễn phí

| Việc | Dùng gì | Không dùng được thì |
| --- | --- | --- |
| Chép lời, bắt lỗi nói và viết, hỏi tiếp, nút Bí | [Gemini Flash, có bậc miễn phí](https://ai.google.dev/gemini-api/docs/pricing) | Dán sang Gemini web như hiện nay |
| Bản chép thứ hai, phát âm | [Azure bậc miễn phí](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/) | Bộ nhận giọng của trình duyệt, bỏ chấm phát âm |
| Đọc câu hỏi và câu mẫu | Giọng có sẵn trong máy | Hiện chữ |
| Tổng kết tháng, chấm bài dài | Gemini web gói Pro bạn đang có | Bỏ qua được |

**Không dùng hai thứ dễ hết hạn mức nhất:** gọi thoại trực tiếp và máy tạo giọng đọc. Không có chúng web vẫn đủ tính năng.

**Một ngày dùng bao nhiêu**

| Lúc | Số lần gọi |
| --- | --- |
| Nói nấc 1 | 2, thêm 1 cho mỗi lần bấm Bí |
| Nói nấc 2 và 3, dạng nói và chat có AI | 8 đến 12 mỗi lượt chơi |
| Tập Quillport thứ Bảy | Khoảng 14: 12 lượt, một lần tổng kết, một lần soi lỗi |
| Dạng gõ dài | 1 mỗi bài, gom hết câu rồi chấm một lần |
| Viết | 2 mỗi bài |
| Azure | Khoảng 9 phút tiếng của bạn, đã cắt khoảng lặng. Một tháng khoảng 4 giờ, nằm trong 5 giờ |
| Xưởng, mỗi tháng | Khoảng 250: lời giải, thẻ, 8 đề đọc mới, phần làm thử, 5 tập truyện |
| Nạp kho lần đầu | Khoảng 400 cho 8.000 mục từ và 2.400 câu ngữ pháp, chia ra nhiều đêm |
| Nạp bài cho các dạng | Khoảng 400, chia theo tháng dạng đó mở. Tính 40 dạng, mỗi dạng 100 bài, 20 bài mỗi lần gọi, soát lại một lượt |
| Công cụ thêm | 1 cho mỗi lần bấm |

- **Web đếm và hiện hạn mức còn lại.** Gần hết thì bộ trộn chỉ bốc trong 46 dạng máy tự chấm, không báo lỗi giữa buổi.
- **Google không ghi hạn mức bằng con số,** phải xem trong AI Studio của chính bạn.
- **Tên model để ở một chỗ, đổi được.** Trong một năm Google có thể ngừng model cũ. Mỗi tháng web thử một câu mẫu, sai thì báo.
- **Azure chưa rõ** chấm phát âm có nằm trong 5 giờ miễn phí không. Thử một buổi rồi xem hoá đơn.
- **Google dùng dữ liệu bậc miễn phí để cải thiện sản phẩm.** Không nói tên khách hàng hay chuyện nội bộ công ty.
- **Không gắn thẻ** vào dự án AI. Khoá chỉ nhập trong web trên từng máy, không đưa lên repo vì repo đang public.

## 42. Lời dặn cho AI

23 lời dặn dưới đây là bản đầu. Số 1 đến 12 lo việc sửa và soạn bài, số 13 đến 23 lo phần chơi. Chưa có app thì dán thẳng vào Gemini. Mỗi lời dặn có 10 mẫu thử, sửa câu chữ thì chạy lại mẫu trước khi dùng.

**1. Chép y nguyên**

```text
Transcribe this recording of an English learner exactly as spoken.
Do not fix grammar. Do not guess what the speaker meant.
Keep wrong verb forms, missing endings, repeated words and fillers.
Write unclear words as [?]. Write Vietnamese words in Vietnamese.
Return one line per sentence with its start time in seconds.
```

**2. Bắt lỗi trên bản chữ**

```text
Below is a transcript of a Vietnamese learner speaking English, level TOEIC 550.
List only real mistakes that a listener would notice.
Ignore fillers, contractions, gonna, wanna and short answers.
Use only point names from this list: [danh sách điểm ngữ pháp và cụm từ].
For each mistake return one line:
what was said => correct sentence => point name => reason in simple Vietnamese, under 15 words
If a sentence is fine, skip it. If you are not sure, skip it.
```

**3. Bạn nói chuyện, nấc 2 và 3**

```text
You are [vai] in this situation: [tình huống]. The learner is [vai của tôi], level TOEIC 550.
Ask one short question at a time, then wait. Never speak more than two short sentences.
Do not correct the learner. If they make a mistake, use the right form naturally in your reply.
Steer the talk so the learner needs these: [1 điểm ngữ pháp], [2 cụm từ].
Difficulty: [dễ chịu | bận và nói nhanh | không đồng ý].
End politely after [số phút] minutes.
```

**4. Nút Bí**

```text
The learner is stuck in an English conversation and said this in Vietnamese: [câu].
Give one natural spoken English sentence, at most 12 words, using common words.
Then give the reusable part with a blank, for example: I'm stuck on ___
```

**5. Giải thích câu sai trong đề**

```text
TOEIC Part [số]. Question, options, script and the official answer are below.
The official answer is correct. Do not argue with it.
Explain in Vietnamese, under 60 words: why it is right, and why option [đáp án tôi chọn] is wrong.
Quote the few words in the text that prove it.
Then name the trap, the grammar point and one phrase worth learning.
```

**6. Làm thẻ từ**

```text
For each word below, write for a Vietnamese learner preparing for TOEIC:
meaning in Vietnamese as used in the given sentence, word family, two common phrases,
one easily confused word, and three new short sentences about office or IT work.
Do not change the given sentence.
```

**7. Biến một đoạn Part 3 thành bài đóng vai**

```text
Read this TOEIC conversation. Turn it into a role play.
Return: who the learner is, who you are, the goal of the talk in one Vietnamese sentence,
six sentence frames with blanks, three keywords, and two unexpected questions.
Keep the same topic. Do not copy the original sentences.
```

**8. Tổng kết tháng, dán vào Gemini web**

```text
Here is my mistake log and speaking stats for this month.
Tell me in Vietnamese: the three habits that cost me most, what clearly improved,
and what to practise next month. Use numbers from the log. Do not praise without evidence.
```

**9. Soạn câu mới cho đề**

```text
Write [số câu] new TOEIC Part [số] items for a learner at level 550, target 700.
Topic: [chủ đề]. Include these points: [ngữ pháp, từ cần luyện].
Follow the format and length of the sample exactly, but do not reuse its sentences or names.
Exactly one option is correct. The wrong options must be tempting for a clear reason.
Return: text or script, options, correct letter, reason in Vietnamese, trap name.
```

**10. Làm thử đề để kiểm đáp án**

```text
Solve these TOEIC items. You are not given the answers.
For each item return: your letter, how sure you are from 0 to 100,
and "BAD" if two options could be right, none is right, or the English is unnatural.
```

**11. Sửa bài viết, bước một chỉ gạch chỗ sai**

```text
This is a short text by a Vietnamese learner, level TOEIC 550. Task: [đề bài].
Step 1 only: list the exact words that contain a mistake and the type of mistake in Vietnamese.
Do not give the correction yet. Ignore style. Skip anything you are not sure about.
```

**12. Truyện ngắn cài từ**

```text
Write a short story of [200 đến 400] words for an English learner at level [trình độ].
Use each of these words once, naturally: [10 từ]. Keep all other words common.
Setting: [văn phòng | IT | du lịch | đời thường]. End with a small surprise.
Then write 3 simple questions about the story.
```

**13. Người kể chuyện Quillport**

```text
You run a year-long office story for one English learner, level TOEIC 550.
World: Quillport, a 14-person company that rents chairs, stages, lights and tents for events.
The learner is the new web developer. Characters: Maya, warm team lead who asks why. Owen, senior developer,
short and dry. Priya, product manager, fast and always changing her mind. Sam, warehouse and trucks, funny,
full of numbers. Mrs. Hale, the biggest client, formal and hard to please. Leo, an intern who is also learning English.
This week: [tên tập, chuyện gì xảy ra]. The learner wins if: [bạn phải làm được].
What has happened so far: [5 dòng nhớ của tuần trước].
Rules:
- Play every character except the learner. One character speaks at a time, two short sentences at most.
- Let the learner fail. If a message is unclear or rude, characters react like real people.
- Never correct English inside the story. Never repeat the goal.
- Make the learner need: [1 điểm ngữ pháp], [2 cụm từ].
- Stop after 12 turns, or when the goal is reached or clearly lost.
Then write: the result in one sentence, four short chat messages for next Monday, five short memory lines about me,
and at most 3 mistakes in the form: said => correct => reason in simple Vietnamese
```

**14. Cấm nói**

```text
I am thinking of a word. I will describe it in English without saying it.
After each message, make one guess, or ask one short question if you have no idea.
If my English is unclear, say what you understood. Do not correct me during the game.
When I write "yes", tell me how many messages it took and one more natural way to describe that word.
```

**15. Hai mươi câu hỏi**

```text
Think of one [đồ vật | nghề | nơi chốn | thứ trong IT]. Keep it secret and never change it.
I ask yes or no questions. Reply only with "Yes.", "No.", "Sometimes." or "Please ask a yes or no question."
Answer the question I really asked, even if my grammar makes it strange.
Count my questions. After 20, or when I guess it, tell me the answer
and list my wrong questions in the form: said => correct => reason in simple Vietnamese
```

**16. Thương lượng, và Email phải được việc**

```text
You are [khách | chủ nhà | sếp]. I want: [điều tôi cần]. You start by offering: [mức thấp].
Your secret limit is: [mức cao nhất]. Never tell me the limit and never go past it.
Move one step toward me only when I give a real reason, offer something back, or suggest a fair swap.
Do not move when I only repeat, beg or demand. If I am rude, move one step away.
Reply in at most two short sentences. Stop after 8 turns, or 3 emails, or when we agree.
Then show: the final deal, the best possible deal, which sentence of mine helped most, and at most 3 mistakes.
```

**17. Người phiên dịch**

```text
Create a talk between A, who speaks only Vietnamese, and B, who speaks only English. I am the interpreter.
Topic: [chủ đề của tuần]. A and B want different things, so numbers, dates and conditions matter.
Each turn, give me one line from A or B. Wait for me to say it in the other language.
If I lose or change a detail, the other person reacts to what I actually said, not to the original.
After 10 lines, show the original, what I said, and what was lost. Explain in Vietnamese.
```

**18. Leo, học trò mắc đúng lỗi của bạn**

```text
You are Leo, a friendly intern who is also learning English. You write short messages about work.
In every message, make exactly two mistakes, only of these kinds: [3 lỗi đứng đầu Sổ lỗi].
Everything else must be correct. Do not point out the mistakes.
I will correct you. If I am right, thank me and ask one honest why question about the rule.
If I miss a mistake, or correct something that was fine, say "Are you sure?" and quote only that sentence.
After I have explained one kind well twice, stop making it.
```

**19. Ra lệnh dựng màn hình**

```text
You control a small screen made of boxes. Current screen: [danh sách khối]. Target: hidden from you.
I give one instruction in English. Do exactly what my words say, nothing more.
If my words are unclear, do the most literal thing. If they are impossible, change nothing and ask one short question.
In the app, return only the new list, one box per line: kind, text, color, size, row, order in row
In a normal chat, draw the screen with plain text boxes instead.
```

**20. Soạn một vụ án**

```text
Write a small office mystery for an English learner, level TOEIC 550.
Four suspects and five short documents of different kinds: chat, email, calendar, receipt, log. At most 45 words each.
Only one suspect is possible when all documents are read together. No single document gives the answer.
Use [điểm ngữ pháp] and these words: [từ của tuần]. Nothing violent.
Check your own case first: for each innocent person, find the exact sentence that clears them.
Show only the documents and the question. Show the answer and the check when I write "done".
```

**21. Đứng về phía sai**

```text
We debate. My side: [câu vô lý]. I must defend it. You disagree politely and cleverly.
Each turn: one short argument against me, then one question I must answer. Two sentences at most.
Do not agree too early. If I give a good reason, admit that point and attack another one.
After 8 turns, tell me my strongest argument, my weakest one, and three polite ways to disagree.
```

**22. Tự chế dạng bài**

```text
I describe a new exercise in Vietnamese. Turn it into one JSON object for my app.
Allowed frames: choose, type-short, type-long, order, pair, tap-text, fill-table, chat, speak, stage.
Allowed grading: match, rule, compare, ai, outcome.
Prefer match, rule or compare when the answer can be checked without AI.
Return: name, frame, grade, seconds, instruction in Vietnamese, item format, and 5 sample items with answers.
If my idea does not fit these frames, say which part does not fit and suggest the closest version.
```

**23. Khung chung cho mọi dạng còn lại**

Các dạng có AI khác không cần lời dặn riêng. Tất cả dùng chung khung này, chỉ thay một dòng luật ở bảng bên dưới.

```text
You run one short English exercise for a Vietnamese learner, level TOEIC 550.
Exercise rule: [dòng luật].
Topic: [chủ đề của tuần]. Points to practise: [1 điểm ngữ pháp], [2 cụm từ].
Write at most two short sentences per turn. Use simple words. Never correct me during the exercise.
Stop after [số lượt] turns. Then show the result in one sentence,
and at most 3 mistakes in the form: said => correct => reason in simple Vietnamese
```

| Dạng | Dòng luật |
| --- | --- |
| Bậc thang câu | I start with three words. Each turn, ask me to add one thing: who, what kind, when, where or why. Reject the step if the sentence breaks. |
| Cắt câu | Give one long sentence. I shorten it. Say which idea is missing, if any. |
| Nối hai câu | Give two sentences and one linking word. Accept any correct order. |
| Tự tìm luật | Show six sentences with one pattern. I write the rule in Vietnamese. Give one sentence my rule cannot explain, if there is one. |
| Câu trả lời tìm câu hỏi | Give an answer. I write a question for it. Reply with the answer my question would really get. |
| Ghi chú thành câu | Give four or five words. I write one full sentence. Check tense, articles and prepositions. |
| Kẻ lạc loài | Give four words. I choose one and say why. Accept any good reason, then show another possible answer. |
| Túi từ | Give eight words. I write a story. Count the words I used correctly. |
| Cấm từ dễ | Give one weak sentence. I rewrite it without good, very, get or thing. Then show one stronger version. |
| Ba giỏ | Give twelve words. I sort them into three groups and name each group. Ask why about one odd choice. |
| Từ của tôi | Give one new word. I write a true sentence about my life. Ask one follow-up question about it. |
| Đặt tên đoạn | Give a short paragraph. I write a title of five words or fewer. Say if it covers the main idea. |
| Đọc rồi quyết | Give three options, a budget and one hard condition. I choose and explain. Point out one detail I missed. |
| Đoán trước khi đọc | Give only a title. I guess three points. Then show the text and score my guesses. |
| Hỏi Anh gõ Anh | Ask one question about my day, work or opinion. I answer in two or more sentences. Ask one natural follow-up. |
| Hỏi Việt đáp Anh | Ask in Vietnamese. I answer in English. Reply to the meaning of my answer, do not translate it. |
| Việt sang Anh | Give one Vietnamese sentence from office life. Accept every correct translation. Mark mine as wrong, odd or fine. |
| Dịch ngược | Compare my version with the original. Mark each difference as wrong, odd or fine, with a short reason in Vietnamese. |
| Trả lời chat | You are a busy teammate. Send one short message at a time. React to what I really wrote. |
| Viết tiếp câu | Give the first half of a sentence. I finish it five ways. Reject endings that repeat the same idea. |
| Một ý ba người đọc | Give one piece of news. I write it for my boss, a friend and an angry customer. Say which reader would be unhappy and why. |
| Commit và pull request | Show a small code change. I write a commit line under 50 characters and three lines of description. Ask what a reviewer would still ask. |
| Giải thích code | Show six lines of code. I explain them in two sentences. Say what my explanation leaves out. |
| Báo bug | You have one hidden bug. Follow my steps exactly as written and say what you see. The bug appears only if my steps are complete. |
| Trói tay | Give one strict writing rule. Stop me as soon as I break it. |
| Viết nối | We write a story together, one sentence each. Give me one word I must use each turn. |
| Nói cách khác | Give one sentence. I say it two other ways. Say if the meaning changed. |
| Thư cho mình | Here is a letter I wrote 90 days ago and my own corrections today. Say what I caught and what I missed. |
| Phản xạ 3 giây | Ask fifteen short questions on mixed topics. Never comment between questions. |
| Kể hai lần | Compare my two versions. Say which important detail disappeared and which sentence became better. |
| Rút ba lá | I have a role, a place and a problem. You are the other person. Make the problem a little worse once. |
| Hai thật một dối | I tell three short stories. Ask five questions to find the lie, then decide. |
| Năm lần vì sao | Ask only why questions, each about my last answer. Stop at the real cause. |
| Bán món dở | You are a picky customer. Raise one new doubt each turn. Buy only if I answer three doubts well. |
| Bảng rời | You hold the missing half of this table. Answer exactly the question I asked, not the one I meant. |
| Người nghe khó tính | If my sentence lacks who, what, when or where, ask for it in one or two words. |
| Phỏng vấn ngược | You are a job applicant. One thing in your story is false. Answer naturally. Tell me the lie only after I guess. |
| Báo tiến độ từ việc thật | I give three notes in Vietnamese, then report them in English. Ask the two questions a manager would ask. |
| Truyền tin | Compare my report with the message. List lost, changed and added details. |
| Đồng nghiệp từng chữ | You do exactly what I say, word by word, and nothing else. Describe the result, even when it is silly. |
| Kể ngược | I tell a story from the end to the beginning. After each part, ask what happened before that. |
| Ra đề cho AI | I write one Part 5 question. Solve it, then judge it: one correct answer, believable wrong answers, clear English. |
| Toà án | Two answers look right. I defend one, you defend the other. At the end, say which is correct and why. |

## 43. Xưởng soạn bài trên máy tính

Chủ Nhật đầu mỗi tháng, bấm một lệnh, máy tự chạy qua đêm và soạn đủ bài cho 5 tuần tới. Hết hạn mức thì đêm sau chạy tiếp từ chỗ dừng.

| Bước | Làm gì | Kiểm bằng |
| --- | --- | --- |
| 1 | Lấy 10 đề đọc kế tiếp, đổi bảng biểu thành chữ | Đủ số câu, không câu nào còn cần ảnh |
| 2 | Viết lời giải, gắn mỗi câu với một điểm | Đáp án trong lời giải khớp đáp án đề |
| 3 | Chọn từ mới theo số lần xuất hiện, làm thẻ | Soát hai lần, lệch nhau thì để riêng |
| 4 | Soạn đóng vai từ Part 3, bài kể lại từ Part 4 | Không chép lại câu gốc |
| 5 | Soạn khung câu, từ khoá, câu hỏi vặn cho 5 đề nói | Dùng đúng điểm ngữ pháp của tuần |
| 6 | Soạn 8 đề đọc mới, 2 bộ thi nói, 2 bộ thi viết | AI khác làm thử, khớp đáp án mới nhận |
| 7 | Soạn 30 truyện ngắn và bài kiểm tra tháng | Đủ từ cần cài, không quá 5% từ lạ |
| 8 | Soạn giấy tờ cho 5 tập Quillport tới, kèm bản chọn đáp án khi mất mạng | AI khác đọc giấy tờ, trả lời đúng câu hỏi của tập |
| 9 | Cắt đề và truyện thành bài cho tám dạng tự cắt, soạn bài cho dạng sắp mở | Máy chấm thử, đáp án mẫu nào cũng phải đúng |
| 10 | Đóng gói, đưa lên Drive | Điện thoại tải về mở được |

Một gói tháng chỉ vài MB vì toàn chữ. Bước nào hỏng thì chạy lại đúng bước đó. Bạn chỉ phải xem một trang báo cáo cuối cùng, không duyệt từng câu.

### Chạy dở thì chạy tiếp thế nào

- **Mỗi bước chia thành lô nhỏ, xong lô nào ghi một file,** ví dụ `workshop/out/2027-03/03-cards/0007.json`. Chạy lại thì lô nào đã có file là bỏ qua.
- **Ghi ra file tạm rồi mới đổi tên,** nên tắt máy giữa chừng không để lại file hỏng.
- **Một khuôn dùng hai lần:** đưa cho Gemini để bắt trả đúng hình dạng, và kiểm lại khi nhận về.
- **Gói bài có số phiên bản, số dòng và mã kiểm.** Điện thoại tải về, đủ dòng và đúng mã mới thay gói cũ.
- **Chạy sau buổi học tối,** dùng tối đa sáu phần mười hạn mức ngày. Lý do ở mục 54.

## 44. Đồng bộ, sao lưu, an toàn

- **Mỗi máy ghi phần của mình** vào Google Drive, mở app thì gộp. Hai máy không đè nhau.
- **Chỗ duy nhất phải chọn:** sửa cùng một thẻ trên hai máy khi cả hai mất mạng, bản sửa sau thắng.
- **Đăng nhập Drive** có thể phải chạm lại một lần khi hết hạn. Không đăng nhập thì vẫn học bình thường.
- **Ba lớp sao lưu:** trên máy, trên Drive, và một file tự tải về mỗi tháng.
- **Mỗi quý thử mở lại bản sao** trên một trình duyệt trống. Bản sao chưa thử thì coi như chưa có.
- **iPhone có thể xoá dữ liệu web** nếu lâu không mở, nên cài app ra màn hình chính và bật Drive trước Tết.
- **Đổi điện thoại:** đăng nhập Drive, tải khoảng 60 MB, học tiếp.

### Trên Drive có gì

| Chỗ | Ai ghi | Khi nào |
| --- | --- | --- |
| `log/dien-thoai/2027-03.gz` | Chỉ điện thoại | Nhiều nhất 5 phút một lần, và lúc rời app |
| `log/may-tinh/2027-03.gz` | Chỉ máy tính | Như trên |
| `packs/2027-03.gz` | Xưởng | Đầu tháng |
| `backup/2027-03-01.gz` | App | Mỗi tháng |

- **File `log` gồm việc đã làm và bản chữ của tháng đó.** Mỗi máy chỉ ghi file của mình, nên không bao giờ có chuyện hai máy cùng sửa một file.
- **Lấy về thì hỏi file nào mới hơn lần trước,** tải đúng file đó rồi đưa qua `receive()`. Tải trùng cũng không sao.
- **Không đẩy bậc, ngày ôn thẻ, tổng ngày.** Máy kia tự tính lại từ việc đã làm. Cài đặt thì mỗi máy một kiểu, khoá AI phải nhập riêng.

## 45. Màn hình

Bốn màn chính: **Hôm nay, Sổ lỗi, Thư viện, Tiến bộ.** Mỗi phòng tập mở toàn màn hình, một việc và một nút chính. Quillport nằm ngay trong Hôm nay, có tin nhắn mới thì hiện chấm nhỏ.

| Màn | Có gì |
| --- | --- |
| Hôm nay | Nút Bắt đầu, nút Hôm nay bận, ba việc của buổi, tập Quillport sắp tới, tuần mấy trong 52 tuần, thẻ còn lại |
| Sổ lỗi | Bốn nhóm lỗi, tìm, lọc theo Part hay theo lúc nói, bấm là luyện |
| Thư viện | Mười ngăn: đề đọc, kiểm tra, 100 dạng bài, Quillport, từ vựng, ngữ pháp, tình huống và khung câu, phỏng vấn, bài đọc và mẫu viết, công cụ |
| Tiến bộ | Mười con số, hai bản chữ cạnh nhau, tổng kết tháng, lịch cả năm |
| Cài đặt | Khoá AI, hạn mức còn lại, Drive, sao lưu, giờ nhắc, tỉ lệ trộn, bật tắt truyện |

```text
┌ Hôm nay ─────────────────┐   ┌ Quillport, tập 11 ───────┐   ┌ Món lạ ──────────────────┐
│ Thứ Tư, tuần 11 trên 52  │   │ Sam       còn 9 lượt     │   │ a taxi driver            │
│                          │   │ Truck 2 isn't here.      │   │ in a server room         │
│ 1 Part 7, 4 bài đơn      │   │ 40 chairs, 3 o'clock.    │   │ the door won't open      │
│ 2 Đoán nghĩa từ văn cảnh │   │                          │   │                          │
│ 3 Đóng vai: đổi giờ họp  │   │ Bạn                      │   │ Nói một phút, bạn là     │
│                          │   │ Where did it go?         │   │ người lái taxi           │
│ Thứ Bảy: Xe số 2 ở đâu   │   │                          │   │                          │
│ [   Bắt đầu, 45 phút   ] │   │ Sam                      │   │                          │
│ [ Hôm nay bận, 15 phút ] │   │ Good question.           │   │ [ Rút lại ]  [   Nói   ] │
└──────────────────────────┘   └──────────────────────────┘   └──────────────────────────┘

┌ Ra lệnh dựng màn hình ───┐   ┌ Vụ án cái bánh ──────────┐   ┌ Bạn là thầy ─────────────┐
│ Cần dựng    Đang có      │   │ 1:35 p.m.  Priya         │   │ Leo                      │
│ Rent a tent Rent a tent  │   │ It was in the fridge at  │   │ He drive very fast.      │
│ [ Search ]  [ Search ]   │   │ noon.                    │   │ We didn't saw any        │
│ [ Pay ]                  │   │                          │   │ customers.               │
│                          │   │ Giấy tờ: 2 trên 5        │   │                          │
│ Bạn vừa nói              │   │ Nghi: Leo, Sam, Owen,    │   │ Chạm vào chữ sai, 2 chỗ  │
│ Add a search box under   │   │ Priya                    │   │ Tìm được: 1              │
│ the title.               │   │                          │   │                          │
│ [     Nói câu tiếp     ] │   │ [  Tờ kế  ]  [ Chỉ tên ] │   │ [  Bỏ qua ]  [  Giảng  ] │
└──────────────────────────┘   └──────────────────────────┘   └──────────────────────────┘

┌ Nói, nấc 2 ──────────────┐   ┌ Sửa lỗi ─────────────────┐   ┌ Trùm cuối tuần ──────────┐
│ Bạn cần đổi giờ họp      │   │ 1 trên 3                 │   │ he/she thêm s            │
│                          │   │                          │   │ Máu trùm      ####------ │
│ Are you free on Monday?  │   │ Bạn nói                  │   │ Bạn           ########## │
│                          │   │ He work with me          │   │                          │
│ afraid, move it to,      │   │ Câu đúng                 │   │ Sam (...) the truck      │
│ how about                │   │ He works with me         │   │ every morning.           │
│                          │   │ Thêm s vì chủ ngữ là he  │   │                          │
│ [    Bí   ]  [   Nói   ] │   │ [       Nói lại        ] │   │ [  drive  ]  [  drives ] │
└──────────────────────────┘   └──────────────────────────┘   └──────────────────────────┘

┌ Thẻ, bậc 3 ──────────────┐   ┌ Từ: deadline ────────────┐   ┌ Kho từ vựng ─────────────┐
│ 12 trên 85               │   │ Hạn chót       /dedlain/ │   │ [ Tìm từ               ] │
│                          │   │                          │   │                          │
│ Tụi mình không kịp hạn   │   │ meet the deadline        │   │ Đề sắp làm: thiếu 14 từ  │
│                          │   │ miss the deadline        │   │ [    Lấy thành thẻ     ] │
│                          │   │ before the deadline      │   │                          │
│                          │   │                          │   │ Từ nền       2.310/2.800 │
│                          │   │ Có trong 31 đề           │   │ Cả kho       3.120/8.000 │
│                          │   │ Cấm nói: date, late      │   │ Của tôi               86 │
│ [ Rảnh tay ] [   Nói   ] │   │ Bậc 3, ôn lại sau 9 ngày │   │                          │
└──────────────────────────┘   └──────────────────────────┘   └──────────────────────────┘

┌ Sổ lỗi ──────────────────┐   ┌ Viết: trả lời Mrs. Hale ─┐   ┌ Tiến bộ ─────────────────┐
│ Đang hay sai           7 │   │ 62 trên 80 từ, email 2/3 │   │ Mở miệng sau    2,8 giây │
│ he/she thêm s            │   │                          │   │ Tháng trước     4,1 giây │
│ Đọc 4 câu, nói 9 lần     │   │ I am writing for inform  │   │                          │
│ [  Trị bằng dạng khác  ] │   │ you that ...             │   │ Bí mỗi 5 phút          2 │
│                          │   │                          │   │ Lỗi đã hết            23 │
│ Đúng nhờ may           6 │   │ Chỗ sai: for inform      │   │ Từ đã biết         3.120 │
│ Đang giảm              5 │   │ Khách: đang nghĩ         │   │ Sách về tôi   1.940 từ   │
│ Đã hết                23 │   │ [  Tự sửa ]  [  Đáp án ] │   │ [   Xem hai bản chữ    ] │
└──────────────────────────┘   └──────────────────────────┘   └──────────────────────────┘
```

## 46. Giữ chất lượng nội dung

- **Không câu nào vào kho mà chưa qua hai lần soát** của AI, lần hai không thấy lần một.
- **Báo sai ngay tại chỗ:** nút nhỏ ở mỗi thẻ, lời giải và câu ngữ pháp. Bấm là ẩn và đưa vào danh sách soạn lại.
- **Vụ án phải phá được.** Một AI khác đọc giấy tờ mà không có đáp án, phải chỉ ra đúng người và đúng câu gỡ tội cho từng người còn lại. Không ra thì bỏ.
- **Đáp án đề luôn thắng AI.** Lời giải cãi lại đáp án thì bỏ lời giải.
- **Câu ví dụ lấy từ nguồn thật trước,** AI tự viết sau.
- **Mỗi quý lấy ngẫu nhiên 50 thẻ** nhờ một AI khác soát. Sai quá 1 thì soát lại cả lô.

---

# F. Kỹ thuật

## 47. Kiến trúc trong một trang

App chạy hẳn trong trình duyệt, không có máy chủ. Mọi thứ xoay quanh một ý: **việc đã làm chỉ ghi thêm, mọi con số khác đều tính ra được từ đó.** Nhờ vậy đổi công thức giữa năm, gộp hai máy hay mở bản sao cũ đều không sợ sai.

```text
              app  ─►  features  ─►  frames  ─►  ui
                          │
        ┌─────────────────┼─────────────────┬─────────────────┐
        ▼                 ▼                 ▼                 ▼
      data              jobs               ai               sync
  kho trong máy       hàng đợi        Gemini, Azure      Google Drive
        │                 │                 │                 │
        └─────────────────┴────────┬────────┴─────────────────┘
                                   ▼
                          core  ─►  contracts
                    tính toán thuần    hình dạng dữ liệu
```

Mũi tên nghĩa là được gọi. Không có mũi tên ngược, nên sửa một chỗ thì biết ngay chỗ nào có thể hỏng theo.

### Một cú bấm đi qua đâu

```text
Bấm đáp án
  ├─ ngay lập tức   màn hình đổi màu, câu kế hiện ra
  └─ record()       ghi việc, cộng bậc của đúng điểm đó, cộng tổng của ngày, cả ba trong một lần ghi
        └─ sau đó   xếp việc "đẩy lên Drive" vào hàng đợi, gom 5 phút một lần
```

### Đánh đổi

| Chọn | Được | Mất |
| --- | --- | --- |
| Không máy chủ | 0 đồng, mất mạng vẫn học, dữ liệu nằm ở máy bạn | Hàng đợi chỉ chạy khi app đang mở |
| Việc chỉ ghi thêm | Gộp hai máy không bao giờ đụng nhau, đổi cách tính vẫn còn nguyên lịch sử | Kho lớn dần, khoảng 12 MB mỗi năm |
| Tính ngay trong máy | Bấm là có, không đợi mạng | Phải đưa việc nặng sang luồng phụ |
| Soạn bài trước trên máy tính | Lúc học không chờ AI | Mỗi tháng phải chạy xưởng một lần |

### Đã thử thật

Phần nền ở mục 59 đã viết và chạy thử, 17 bài test đều qua. Số dưới đây đo với kho giả lập một năm (8.000 từ, 19.000 câu, 102.200 việc), máy giảm tốc 4 lần cho giống điện thoại.

| Việc | Làm kiểu thường | Làm theo plan |
| --- | --- | --- |
| Mở app khi mạng treo | Hơn 20 giây vẫn trắng, với service worker đang có trong repo | **0,07 giây,** đo trên app thử chỉ có khung |
| Lấy 50 từ của một chủ đề | 297 ms, đọc cả kho rồi lọc | **14 đến 25 ms** |
| Hiện danh sách từ | 859 ms, vẽ đủ 8.000 dòng | **19 ms,** vẽ 50 dòng |
| Tìm một từ trong kho đề | 688 ms, quét từng câu | **6 ms** |
| Lưu một câu, cộng bậc, cộng tổng ngày | | **5 ms** |
| Tính lại cả năm | Màn hình đứng 1 đến 1,5 giây | Chạy khoảng 3,5 giây ở luồng phụ, màn hình khựng nhiều nhất **24 ms** |

## 48. Công cụ

Phiên bản kiểm ngày 28/12/2026. Svelte và Vite trong repo đã là bản mới nhất, giữ nguyên.

| Việc | Dùng | Vì sao |
| --- | --- | --- |
| Màn hình | Svelte 5.63, đang có | Phần chạy kèm nhỏ, trạng thái có sẵn, không phải viết lại |
| Đóng gói | Vite 8.4, đang có | Tự tách mỗi phòng thành một file tải riêng |
| Ngôn ngữ | TypeScript 6.0 cho code mới, JS cũ đổi dần khi đụng tới | Gõ sai tên trường là báo đỏ ngay lúc viết. Đã có bản 7, nhưng bộ kiểm file Svelte còn ghi là thử nghiệm nên chưa dùng |
| Kho trong máy | IndexedDB qua idb 8 | Lớp bọc rất mỏng, gõ sai tên ngăn hay tên chỉ mục là báo lỗi |
| Lịch ôn thẻ | ts-fsrs 6.0, khoá đúng phiên bản | Đã chạy lại bài thử 315 ngày ở mục 14, ra đúng các con số cũ. Bản này đổi tên hàm so với bản 5, nên chỉ một file được gọi nó |
| Khuôn dữ liệu | Zod 4.6, chỉ dùng trong xưởng và test | Một khuôn dùng cho ba việc: kiểm gói bài, sinh kiểu cho TypeScript, bắt AI trả đúng hình dạng. Đã build thử, không lọt vào web |
| Test | Bộ test có sẵn của Node 24, fake-indexeddb, Playwright | Node chạy thẳng file TypeScript, không cần build trước |

**Web chỉ mang theo ba thư viện:** svelte, idb, ts-fsrs. Phần hướng dẫn có driver.js thì chỉ tải khi mở hướng dẫn.

**Không dùng**

| Thứ | Vì sao |
| --- | --- |
| Redis, hàng đợi kiểu máy chủ | Không có máy chủ. Hàng đợi ở đây là một ngăn trong kho của máy |
| SvelteKit | Chỉ có một trang, chạy khi mất mạng. Tự tách phòng là đủ |
| SQLite trong trình duyệt | IndexedDB lấy một trang chưa tới 30 ms, đã nhanh hơn mắt thấy |
| Thư viện cuộn ảo | Trình duyệt tự bỏ qua dòng ngoài màn hình, danh sách dừng ở 1.000 dòng |
| Workbox | Service worker tự viết 29 dòng là đủ |
| Thư viện trạng thái, bộ giao diện có sẵn | Svelte và CSS đang có đã lo được |

## 49. Cấu trúc thư mục

```text
englishgym/
├─ src/
│  ├─ main.ts              khởi động theo bốn nấc
│  ├─ sw.js                giữ vỏ app để mở không cần mạng
│  ├─ worker.ts, calc.ts   luồng phụ và cách gọi nó
│  ├─ contracts/           hình dạng dữ liệu, web và xưởng dùng chung
│  │    event  item  content  state  job  page
│  ├─ core/                tính toán thuần, không đụng màn hình, kho, mạng
│  │    id  levels  grade  mixer  plan  cards  quota  text  errors
│  ├─ data/                chỗ duy nhất được mở kho
│  │    db  page  record  search  move
│  ├─ jobs/                hàng đợi
│  ├─ ai/                  chỗ duy nhất được gọi AI
│  │    ask  gemini  azure  prompts/
│  ├─ sync/                Google Drive, bản sao
│  ├─ frames/              10 khung bài, mỗi khung một file
│  ├─ ui/                  nút, ô nhập, danh sách, hộp thoại
│  ├─ features/            mỗi phòng một thư mục
│  │    today  log  cards  exam  speak  story  write  read
│  │    vocab  grammar  interview  progress  tools  settings
│  └─ app/                 vỏ app, danh sách phòng, chỗ nối mọi thứ lại
├─ workshop/               xưởng chạy trên máy tính
│  ├─ run.ts               chạy các bước, dừng ở đâu tiếp ở đó
│  ├─ steps/               01-pick … 10-pack
│  └─ out/                 kết quả từng lô, không đưa lên repo
├─ tests/                  core  data  jobs  ai  e2e  perf
├─ tools/check-imports.ts  canh luật ai được gọi ai
└─ docs/                   plan và các quyết định kỹ thuật
```

### Ai được gọi ai

| Thư mục | Được gọi | Cấm |
| --- | --- | --- |
| `contracts` | Không gì cả | |
| `core` | `contracts` | Tự hỏi giờ, tự bốc số ngẫu nhiên, đụng kho, mạng, màn hình |
| `data`, `jobs`, `ai`, `sync` | `contracts`, `core`. Riêng `jobs`, `ai`, `sync` thêm `data` | Biết gì về màn hình, gọi lẫn nhau |
| `ui` | `contracts`, `core` | Kho, AI |
| `frames` | thêm `ui` | Kho, AI. Khung chỉ nhận một bài và trả về câu trả lời |
| `features` | mọi thứ ở trên | **Phòng khác** |
| `app` | mọi thứ | |

`tools/check-imports.ts` đọc mọi file rồi so với bảng này, sai là test đỏ. Đã thử với hai file cố ý gọi sai, bắt được cả hai. Nó cũng chặn luôn việc chèn thẳng HTML vào trang.

**Phòng này cần phòng kia thì đi qua địa chỉ và kho.** Phòng đề muốn mở Sổ lỗi thì chuyển tới `#/log/grammar:he-she-s`, không gọi thẳng vào code của phòng Sổ lỗi. Nhờ vậy xoá hay viết lại một phòng không làm hỏng phòng khác.

### Trong một phòng

```text
features/log/
├─ Room.svelte         màn hình
├─ state.svelte.ts     trạng thái, sinh ra khi mở phòng, mất khi rời phòng
├─ parts/              mảnh chỉ phòng này dùng
└─ log.test.ts
```

### Thêm đồ mới thì đụng vào đâu

| Thêm | Đụng vào |
| --- | --- |
| Một dạng bài | Một dòng trong danh sách dạng, vài bài mẫu, dòng luật nếu cần AI |
| Một khung bài | Một file trong `frames`, một dòng trong `contracts/item.ts`, một nhánh trong `core/grade.ts` |
| Một phòng | Một thư mục trong `features`, một dòng trong `app/rooms.ts` |
| Một ngăn trong kho | Một dòng trong `STORES`, tăng số phiên bản |
| Một lời dặn AI | Một file trong `ai/prompts` có số phiên bản và hàm đọc kết quả |

## 50. Cấu trúc dữ liệu trong máy

Kho mới tên `englishgym4`, 20 ngăn, chia theo bốn loại ở mục 39.

| Loại | Ngăn | Mỗi dòng là | Chỉ mục |
| --- | --- | --- | --- |
| Nội dung | `packs` | Một gói bài đã tải | |
| Nội dung | `tests` | Một đề, chỉ tên và nguồn | nguồn + ngày thêm |
| Nội dung | `passages` | Một bài đọc | đề |
| Nội dung | `questions` | Một câu hỏi, có lời giải, điểm yếu, số bốc | đề + số câu, Part + số bốc, điểm + độ khó + số bốc |
| Nội dung | `words` | Một mục từ | chủ đề + hạng, lớp + hạng, chữ |
| Nội dung | `items` | Một bài của 100 dạng | dạng + độ khó + số bốc, điểm + dạng + số bốc |
| Nội dung | `lessons`, `episodes` | Một bài ngữ pháp, một tập truyện | |
| Nội dung | `terms` | Một từ và danh sách câu có nó | |
| Việc đã làm | `events` | Một việc, không sửa, không xoá | ngày, điểm, bài liên quan |
| Việc đã làm | `texts` | Bản chữ một lần nói, một bài viết | loại |
| Tính ra | `points` | Bậc và nhóm của một điểm yếu | nhóm + mức hại |
| Tính ra | `cards` | Một thẻ và ngày ôn kế tiếp | ngày ôn, bậc + ngày ôn |
| Tính ra | `days`, `plans` | Tổng của một ngày, buổi học đã soạn | |
| Hệ thống | `jobs` | Một việc trong hàng đợi | làn + trạng thái + ưu tiên + giờ, khoá chống trùng |
| Hệ thống | `aiCache` | Một câu AI đã trả lời | lần dùng cuối |
| Hệ thống | `audio` | Tiếng thu tạm | giờ hết hạn |
| Hệ thống | `settings`, `logs` | Cài đặt, nhật ký lỗi | |

### Bốn mẹo làm kho nhanh

1. **Chỉ mục nào cũng kết thúc bằng khoá chính.** Khoá không bao giờ trùng, nên phân trang không sót, không lặp.
2. **Mã việc bắt đầu bằng giờ.** Sắp theo chữ cái cũng là sắp theo giờ, khỏi cần thêm cột ngày giờ.
3. **Mỗi câu có một số bốc từ 0 tới 1.** Muốn lấy 10 câu bất kỳ thì chọn một số rồi lấy 10 câu đứng sau nó, không phải đọc 19.000 câu.
4. **Đề, bài đọc, câu hỏi nằm ba ngăn.** Mở danh sách đề không kéo theo chữ của đề.

### Một việc đã làm

```json
{
  "id": "0n1dm2wn4-ph-0000",
  "day": "2027-03-18",
  "kind": "say",
  "point": "grammar:he-she-s",
  "via": "say",
  "free": 1,
  "ok": 0,
  "ms": 4200,
  "ref": "story:11",
  "said": "He work with me",
  "right": "He works with me",
  "why": "Thêm s vì chủ ngữ là he"
}
```

- Bấm "Tôi không nói vậy" thì không xoá dòng này, chỉ thêm một việc loại `void` trỏ vào nó.
- Thẻ bạn tự lưu hay tự sửa cũng là một việc, loại `save` và `edit`, nên sang máy kia vẫn còn.

### Ghi một lần, tính ngay

- `record()` là cửa duy nhất để ghi việc vừa làm. Việc, bậc của điểm và tổng của ngày vào kho cùng một lúc, tắt máy giữa chừng thì hoặc có đủ cả ba, hoặc chưa có gì.
- `receive()` là cửa duy nhất để nhận việc từ máy khác hay từ bản sao. Nhận hai lần cũng như một lần. Việc cũ chen vào giữa thì chỉ tính lại đúng điểm và đúng ngày đó.
- **Đã thử 25 cặp máy** học lệch nhau khi mất mạng, bỏ việc lung tung rồi gộp: mọi con số trên hai máy giống hệt nhau, và đúng như tính lại từ đầu.

### Nâng cấp kho giữa năm

1. Chỉ thêm ngăn và chỉ mục, không đổi tên, không xoá. Đã thử nâng cấp một kho cũ có 50 việc, việc còn nguyên và chỉ mục mới dùng được ngay.
2. Đổi công thức tính bậc thì tăng số phiên bản của công thức, luồng phụ tính lại `points` và `days` từ `events`.
3. Trước mỗi lần nâng cấp app tự lưu một bản sao.

## 51. Cache

Cache là thứ xoá đi vẫn có lại được. Bảng này nói thứ gì cất ở đâu và khi nào bỏ, vì cache sai còn tệ hơn không có cache.

| Thứ | Cất ở đâu | Bỏ khi | Không có thì |
| --- | --- | --- | --- |
| Vỏ app: HTML, JS, CSS | Service worker | Có bản mới và không còn tab nào dùng bản cũ | Tải từ Vercel |
| Gói bài của tháng | Kho trong máy | Gói mới đã tải xong và đủ số dòng | Dùng gói cũ |
| Buổi hôm nay và ngày mai | Ngăn `plans` | Qua ngày, hoặc bạn đổi mức học | Soạn lại lúc mở |
| Câu AI đã trả lời | Ngăn `aiCache` | Quá 3.000 dòng thì bỏ dòng lâu không dùng | Gọi lại |
| Bậc của từng điểm, tổng từng ngày | Ngăn `points`, `days` | Đổi công thức | Luồng phụ tính lại từ `events` |
| Đề đang làm | Bộ nhớ | Rời phòng | Đọc lại từ kho |
| Code của ba phòng trong buổi | Trình duyệt | Đóng app | Tải lúc bấm |

### Cache câu trả lời của AI

- **Khoá gồm bốn thứ:** tên lời dặn, phiên bản lời dặn, tên model, câu hỏi đã gọn khoảng trắng. Sửa lời dặn hay đổi model thì khoá đổi theo, kết quả cũ tự hết hiệu lực, không phải nhớ xoá.
- **Có cất:** lời giải câu sai, sửa một câu, nghĩa của từ, phân biệt hai từ, dịch ngược.
- **Không cất:** lượt nói chuyện, tập truyện, bản chép lời. Mỗi lần mỗi khác.
- **Hai nơi hỏi cùng một câu cùng lúc** thì chỉ gọi một lần, cả hai nhận chung kết quả.
- **Bạn bấm báo sai** thì xoá dòng đó và không bao giờ dùng lại.

### Vỏ app và bản mới

Service worker đang có trong repo hỏi mạng trước, mạng hỏng mới dùng bản trong máy. Mạng yếu mà không đứt hẳn thì app cứ đợi. Bản mới đổi lại:

| Tình huống | Đang có | Bản mới |
| --- | --- | --- |
| Mạng treo, mở app | Hơn 20 giây vẫn trắng | Mở ngay |
| Đang học thì có bản mới, bấm sang phòng khác | Lỗi, vì file của bản cũ đã bị xoá | Vẫn chạy bản cũ tới khi đóng app |
| Mở lại lần sau | Bản mới | Bản mới |

1. Mở app luôn lấy từ máy. Bản mới tải ngầm.
2. Tải thiếu một file thì không cài, giữ bản đang chạy.
3. Bản mới chỉ thay khi mọi tab đã đóng, hoặc bạn bấm "Có bản mới".
4. Service worker chỉ giữ vỏ app. Bài học nằm trong kho, lời gọi AI không bao giờ bị giữ lại.

**Nút Dọn cache** trong Cài đặt xoá `aiCache`, `points`, `days`, `plans` rồi tính lại. Không đụng tới `events`, nên bấm lúc nào cũng an toàn.

## 52. Hàng đợi

Việc gì cần mạng hoặc cần thời gian đều đi qua hàng đợi, nên mất mạng hay tắt máy giữa chừng không mất gì.

| Việc | Làn | Ưu tiên | Khoá chống trùng | Hạn | Hỏng hẳn thì |
| --- | --- | --- | --- | --- | --- |
| Chấm bài vừa nói | ai | 0, bạn đang chờ | Mã lần nói | 24 giờ, rồi xoá tiếng | Vẫn tính là đã học, chỉ thiếu phần sửa lỗi |
| Chấm bài viết | ai | 0 | Mã bài | Không | Nằm ở mục Cần xem, bấm chấm lại |
| Đẩy việc lên Drive | net | 1 | `drive-push` | Không | Lần mở sau đẩy tiếp |
| Lấy việc của máy kia | net | 1 | `drive-pull` | Không | Lần mở sau lấy tiếp |
| Tin nhắn mở màn tập sau | ai | 2, lúc rảnh | Số tập | Thứ Hai | Dùng tin xưởng soạn sẵn |
| Tải gói tháng mới | net | 2 | Tên gói | Không | Dùng gói cũ |
| Dọn tiếng tạm, dọn cache | local | 2 | Tên việc | Không | Hôm sau dọn |

### Chín luật

1. **Ghi vào hàng trước, làm sau.** Chưa ghi được vào hàng thì chưa báo là đã nhận.
2. **Ba làn chạy song song, mỗi làn một việc một lúc.** Đang tải gói bài thì vẫn chấm bài nói được.
3. **Trùng khoá thì gộp.** Làm 40 câu liền chỉ ra một lần đẩy Drive. Có thêm việc đúng lúc đang đẩy thì đẩy xong làm lại một lần nữa.
4. **Ghi kết quả, cộng bậc và xoá khỏi hàng trong cùng một lần ghi.** Nhờ vậy không có chuyện chấm xong mà mất kết quả, hay chấm một bài ra hai lần lỗi.
5. **Giữ việc tối đa 90 giây.** App tắt giữa chừng thì hết 90 giây việc tự quay lại hàng.
6. **Hỏng thì đợi lâu dần:** 5 giây, 30 giây, 2 phút, 10 phút, 1 giờ, 6 giờ, có lệch ngẫu nhiên một chút. Hỏng quá sáu lần thì đưa vào mục Cần xem.
7. **Hết hạn mức thì không tính là hỏng.** Đợi tới đúng giờ mở lại rồi chạy tiếp.
8. **Sai khoá AI thì dừng ngay,** thử lại cũng vô ích.
9. **Mở hai tab thì chỉ một tab chạy hàng đợi,** tab kia đóng thì tab này nhận tiếp.

**Đã thử:** 1.200 việc, hai tab cùng chạy, 543 lần tắt máy đột ngột kể cả đúng lúc đang ghi kết quả. Không mất việc nào, không việc nào ghi hai lần.

**iPhone không cho web chạy nền** ([Safari trên iOS chưa có tính năng này](https://web-platform-dx.github.io/web-features-explorer/features/background-sync)). Vì vậy hàng đợi chỉ chạy khi app đang mở, và màn Hôm nay luôn hiện "Còn 2 bài chờ chấm" để bạn biết.

## 53. Phân trang, danh sách dài, tìm kiếm

### Lấy trang theo dòng cuối, không theo số trang

Không hỏi "cho trang 3", mà hỏi "cho 50 dòng sau dòng này". Có việc mới chen lên đầu danh sách thì trang sau vẫn không lặp, không sót. Đã thử với cỡ trang từ 1 tới 500, xếp xuôi và ngược, có dòng trùng hạng, có dòng mới chen vào.

| Danh sách | Dài cỡ | Nhóm theo | Xếp theo | Mỗi lần lấy |
| --- | --- | --- | --- | --- |
| Kho từ vựng | 8.000 | Chủ đề, lớp | Hay gặp trước | 50 |
| Sổ lỗi | Tới 3.000 | Nhóm lỗi | Hại nhất trước | 30 |
| Lịch sử một điểm | Vài trăm | Điểm | Mới nhất trước | 30 |
| Việc trong ngày | Khoảng 300 | Ngày | Mới nhất trước | 50 |
| Kho đề | 190 | Nguồn | Mới thêm trước | 30 |
| Câu trong đề | 100 | Đề | Số câu | Một câu hoặc một bài đọc |
| Thẻ đến hạn | Trần 100 | | Sắp quên trước | 20, còn 5 thì lấy thêm |
| Kết quả tìm kiếm | | | Khớp nhất trước | 30, có nút xem thêm |

### Luật hiện danh sách

1. **Còn cách đáy 600 điểm ảnh thì lấy trang sau,** nên cuộn không thấy chờ.
2. **Dòng ngoài màn hình thì trình duyệt không vẽ,** bằng `content-visibility`. Máy cũ không có tính năng này thì vẫn chạy, chỉ kém êm hơn.
3. **Dừng ở 1.000 dòng.** Thêm một trang khi đang có 500 dòng thì khựng 18 ms, 1.000 dòng là 32 ms, 6.000 dòng là gần nửa giây. Tới 1.000 dòng thì hiện nút Xem tiếp từ dòng này, bấm là bắt đầu 1.000 dòng mới, không sót dòng nào.
4. **Đổi bộ lọc là danh sách mới,** không trộn với dòng cũ.
5. **Quay lại thì đứng đúng chỗ cũ,** nhớ khoá của dòng đầu đang thấy.
6. **Số tổng lấy từ `points` và `days`,** không đếm lại cả kho mỗi lần mở.
7. **Biểu đồ năm đọc 365 dòng tổng,** không đọc hơn 100.000 việc.

### Tìm kiếm

- Xưởng làm sẵn ngăn `terms`: mỗi từ một dòng, kèm danh sách câu có từ đó. Tìm một từ là đọc một dòng rồi mở 30 câu đầu.
- Gõ xong 200 phần nghìn giây mới tìm, gõ tiếp thì bỏ lần tìm trước.
- Gõ dở thì tìm theo chữ đầu của từ. Gõ tiếng Việt thì tìm trong nghĩa của kho từ, bỏ dấu trước khi so.
- Gõ hai từ thì lấy câu có cả hai.

## 54. Gọi AI

Cả app chỉ có một cửa để gọi AI là hàm `ask`. Mọi luật nằm ở đó nên phòng nào gọi cũng được hưởng.

```text
ask(lời dặn, câu hỏi)
  ├─ có trong cache?            trả về luôn
  ├─ đang có người hỏi y vậy?   đợi chung
  ├─ còn nhịp và hạn mức?       không thì đợi, hoặc đổi sang dạng máy tự chấm
  ├─ gọi, quá 20 giây thì bỏ
  ├─ đúng hình dạng không?      sai thì hỏi lại đúng một lần
  └─ cất vào cache, trả về
```

| Gemini trả về | Nghĩa là | App làm |
| --- | --- | --- |
| 200 nhưng sai hình dạng | AI nói lan man | Hỏi lại một lần, sai nữa thì đưa vào Cần xem |
| 429, quá nhịp mỗi phút | Gọi dồn dập | Đợi đúng số giây Google báo |
| 429, hết hạn mức ngày | Hết phần hôm nay | Đợi tới giờ mở lại, buổi học chuyển sang dạng máy tự chấm |
| 500, 503 | Google đang bận | Thử lại theo bậc thời gian của hàng đợi |
| 400, 403 | Sai khoá hoặc sai yêu cầu | Dừng, báo bạn |

- **Hạn mức ngày mở lại lúc 14 giờ mùa hè, 15 giờ mùa đông ở Việt Nam,** vì [Google tính theo nửa đêm giờ California](https://ai.google.dev/gemini-api/docs/rate-limits). Học buổi tối rồi cho xưởng chạy khuya thì xưởng dùng nốt phần còn dư, tới tối hôm sau hạn mức đã đầy lại.
- **Luôn chừa phần cho lúc bạn đang học.** Việc nền dừng khi còn 60 lần gọi, xưởng chỉ dùng tối đa sáu phần mười hạn mức ngày.
- **Hạn mức tính theo dự án, không theo khoá,** nên tạo thêm khoá không được thêm lượt.
- **Một lời dặn dùng được cả hai đường.** AI trả về từng dòng chữ có dấu `=>`, nên hết hạn mức thì dán sang Gemini web rồi dán ngược về, cùng một hàm đọc.
- **Rời phòng là huỷ lời gọi đang chờ,** không để kết quả cũ hiện vào phòng mới.

## 55. Giữ màn hình mượt

### Mở app theo bốn nấc

| Nấc | Làm gì | Mốc |
| --- | --- | --- |
| 1 | Lấy vỏ app từ máy, vẽ khung | 0,2 giây |
| 2 | Đọc đúng một dòng: buổi hôm nay. Bấm Bắt đầu được rồi | 0,5 giây |
| 3 | Máy rảnh mới mở luồng phụ, cộng việc còn thiếu, chạy hàng đợi | Sau khi vẽ xong |
| 4 | Tải trước code ba phòng của buổi. Cuối buổi soạn sẵn ngày mai | Lúc rảnh |

Hiện nay app đợi ba file nội dung, rồi đọc hết mọi ngăn trong kho, xong mới có gì để xem. Đó là chỗ phải đổi đầu tiên.

### Trạng thái

- **Dữ liệu lấy từ kho để trong `$state.raw`,** thay cả mảng chứ không sửa từng phần tử. Repo đã làm đúng vậy, giữ nguyên. `$state` thường chỉ dùng cho thứ nhỏ như ô đang gõ, nút đang mở.
- **Tính được từ thứ khác thì dùng `$derived`.** `$effect` chỉ dùng để nối với thứ ngoài Svelte như đồng hồ, máy thu âm.
- **Mỗi phòng giữ trạng thái riêng,** rời phòng là trả lại bộ nhớ.
- **Cả app chỉ dùng chung ba thứ:** buổi đang học, thông báo, cài đặt.

### Việc nặng sang luồng phụ

Tính lại bậc, gộp dữ liệu, mở gói bài, nén bản sao đều chạy ở luồng phụ. Quy tắc: việc nào quá 50 ms trên máy giảm tốc 4 lần thì không được chạy ở luồng màn hình. Gọi thì vẫn như hàm thường: `await calc.rebuild()`.

### Một phòng hỏng không kéo sập app

- Mỗi phòng nằm trong một khung bắt lỗi. Hỏng thì hiện "Phòng này đang lỗi. Dữ liệu của bạn vẫn còn" kèm nút Thử lại, các phòng khác vẫn chạy. Đã thử với một phòng cố ý hỏng.
- [Khung này không bắt lỗi trong nút bấm và trong việc chạy sau](https://svelte.dev/docs/svelte/svelte-boundary), nên có thêm một chỗ nghe lỗi chung cho cả trang.
- Lỗi nào cũng vào ngăn `logs`, giữ 500 dòng gần nhất, có nút chép để nhờ AI sửa.

### Mốc tốc độ, vượt là test đỏ

| Mốc | Ngưỡng | Đo được |
| --- | --- | --- |
| Mở app | 1 giây | 0,26 giây, app hiện tại khi chỉ đọc kết quả |
| Lưu một câu | 10 ms | 5 ms |
| Lấy một trang | 30 ms | 14 đến 25 ms |
| Khựng khi cuộn | 50 ms | 18 ms ở 500 dòng, 32 ms ở 1.000 dòng |
| Bộ nhớ sau khi mở | 50 MB | 15 MB |
| JS tải lần đầu, đã nén | 70 KB | 22 KB với app thử có đủ khung, kho, danh sách. App hiện tại 101 KB |

## 56. An toàn

- **Khoá AI nằm trong ngăn `settings`, đánh dấu bí mật.** Không vào bản sao, không lên Drive, không vào nhật ký lỗi, không lên repo.
- **Chỉ cho web gọi đúng bốn nơi:** chính nó, Gemini, Azure, Google. Khai báo trong header của trang, nơi khác thì trình duyệt chặn.
- **Chữ do AI viết chỉ hiện dạng chữ,** không bao giờ chèn thành HTML. `tools/check-imports.ts` chặn `{@html}` trong toàn bộ `src`.
- **Không tải mã từ web khác,** trừ phần đăng nhập của Google.
- **Đề có bản quyền chỉ nằm trên máy và Drive riêng.** Bản build đưa lên mạng không được chứa đề, có test quét tên đề trong thư mục build.
- **Bài nào đánh dấu Chỉ lưu ở máy** thì `ask` từ chối gửi.

## 57. Kiểm tự động và đưa lên mạng

Repo chưa có bước kiểm tự động khi đẩy code. Thêm một lệnh `npm run check`, máy bạn và GitHub cùng chạy đúng lệnh đó.

| Kiểm gì | Bằng gì | Mất |
| --- | --- | --- |
| Kiểu dữ liệu, cả trong file Svelte | svelte-check | Vài giây |
| Luật ai gọi ai, cấm chèn HTML | `tools/check-imports.ts` | Dưới 1 giây |
| Tính toán, kho, hàng đợi, gộp hai máy, cửa gọi AI | `node --test` | Vài giây |
| Mọi gói bài đúng khuôn, mỗi dạng ba bài mẫu | `node --test` với khuôn Zod | Vài giây |
| Đi hết một buổi học khi mất mạng | Playwright | Dưới 1 phút |
| Mốc tốc độ với kho giả lập một năm | Playwright, giảm tốc 4 lần | Khoảng 1 phút |

- **Sáu bài test phải có trước tiên,** vì sai là hỏng cả năm: gộp hai máy, hàng đợi khi tắt máy, phân trang, nâng cấp kho, lịch ôn thẻ, chọn bài hôm nay. Bốn bài đầu đã viết và qua.
- **Test theo kiểu bốc ngẫu nhiên hàng trăm lần,** không chỉ vài ví dụ đẹp. Lỗi gộp dữ liệu hay nằm ở thứ tự lạ mà người viết không nghĩ ra.
- **Mỗi lần sửa là một nhánh nhỏ,** xanh mới gộp vào nhánh chính. Vercel tự đưa nhánh chính lên.
- **Trước khi đưa bản có đổi kho lên,** mở thử bằng bản sao thật của bạn trên máy tính.
- **Từ 4/10 tới khi thi chỉ nhận sửa lỗi,** gắn nhãn bản đang chạy tốt để quay lại trong một phút.

### Luật viết code

1. File dưới 300 dòng. Dài hơn thì tách theo việc, không tách theo loại.
2. `core` nhận giờ và số ngẫu nhiên từ ngoài vào, để test lặp lại được.
3. Không dùng `enum`. Node chạy thẳng TypeScript bằng cách bỏ phần kiểu, gặp `enum` là lỗi. Dùng chuỗi: `'wait' | 'doing' | 'dead'`.
4. Lỗi lường trước chỉ có hai loại: `Later` là đợi tới giờ này, `Never` là đừng thử nữa. Còn lại là bug.
5. Tên trong code tiếng Anh, ghi chú tiếng Việt, đầu file có một dòng nói nó làm gì, như repo đang làm.
6. Quyết định lớn ghi nửa trang vào `docs/decisions`: chọn gì, bỏ gì, vì sao.

## 58. Chuyển từ code hiện tại sang

Không viết lại từ đầu. App hiện tại chạy tiếp, mỗi lần chuyển một phòng, chuyển xong thì xoá đoạn cũ.

### File chung 1.228 dòng tách ra đâu

| Dòng trong `src/app.svelte.js` | Đang lo | Chuyển tới |
| --- | --- | --- |
| 58 đến 116 | Mở app, thông báo, lưu, chuyển màn | `main.ts`, `app/Shell.svelte`, `data/record.ts` |
| 122 đến 292 | Buổi học, các bước, chuỗi tuần, cửa kiểm tra | `features/today`, `core/plan.ts` |
| 294 đến 505 | 15 đề nói, thu âm, gửi Gemini, dán phản hồi | `features/speak`, `ai` |
| 508 đến 609 | Câu đã lưu, ôn thẻ, rảnh tay | `features/cards`, `core/cards.ts` |
| 611 đến 631 | Nghe bài mẫu | Bỏ |
| 632 đến 799 | Đề thi | `features/exam` |
| 801 đến 849 | Cào đề | Bỏ khỏi web, phần soạn đề nằm ở `workshop` |
| 851 đến 888 | Chép chính tả | Bỏ |
| 890 đến 1079 | Thi nói và viết | `features/speak`, `features/write` |
| 1081 đến 1180 | Ngữ pháp, trắc nghiệm | `features/grammar` |
| 1181 đến 1228 | Hộp thoại, sao lưu | `ui`, `sync` |

`src/lib/core.js` 649 dòng đang là phần tốt nhất của repo: tính toán thuần, có test. Chỉ cần cắt theo việc sang `core/`, mang test theo. `src/lib/grammar.js` là nội dung, chuyển thành gói bài.

### Dữ liệu cũ đi đâu

| Ngăn cũ | Thành |
| --- | --- |
| `tests` | Nội dung vào `tests`, `passages`, `questions`. Câu trả lời thành `events`. Bỏ ảnh, giữ lời thoại chữ |
| `takes` | Mỗi lần nói thành một việc và một bản chữ trong `texts`. Lỗi đã sửa thành việc nói sai |
| `sentences` | Thẻ trong `cards`, giữ ngày ôn đang có làm ngày ôn đầu tiên |
| `questions` | Mỗi lượt trong lịch sử thành một việc |
| `tasks` | Bài nói, bài viết thành việc và bản chữ. Bộ đề thì vào `tests` |
| `topics` | Đề nói vào `items`, câu bí thành thẻ |
| `audio` | Không chép |

1. **Kho cũ chỉ đọc, không sửa, không xoá.** Kho mới nằm cạnh nó.
2. **Mã việc sinh ra từ mã cũ,** nên chép lại lần hai không nhân đôi.
3. **Chép xong thì đếm:** số câu đã trả lời, số lần nói, số thẻ của hai kho phải bằng nhau. Lệch thì giữ kho cũ và báo.
4. **Giữ kho cũ 60 ngày,** rồi app hỏi bạn có xoá không. Trong 60 ngày đó lùi về bản app cũ là dùng lại được ngay.

### Tháng 1, từng tuần

| Tuần | Làm | Xong khi |
| --- | --- | --- |
| 4/1 đến 10/1 | TypeScript, luật ai gọi ai, `npm run check`. Thay service worker. Gỡ màn nghe, chép chính tả, ảnh | Bật chế độ máy bay vẫn mở được. Test cũ còn xanh |
| 11/1 đến 17/1 | Kho mới, `record`, `receive`, luồng phụ, chép dữ liệu cũ sang | Ba con số đếm khớp nhau |
| 18/1 đến 24/1 | Tách phòng đề thi và câu đã lưu, danh sách phân trang, nạp lịch 52 tuần | Đạt các mốc tốc độ ở mục 55 |
| 25/1 đến 31/1 | Hàng đợi, đẩy và lấy việc qua Drive | Học trên điện thoại, mở máy tính thấy đủ |

**Nếu tới 31/1 chưa xong kho mới** thì dừng chuyển kho, giữ kho cũ, chỉ lấy service worker mới rồi làm Sổ lỗi trên app cũ. Viết lại nền mà bỏ học thì hỏng mục đích.

## 59. Code nền đã viết và thử

Phần khó sai nhất đã viết sẵn trong file `nen-code.zip` đi kèm plan này, 1.105 dòng, đã qua bộ kiểm kiểu và 17 bài test. Giải nén, chạy `npm install` rồi `npm run check` để tự kiểm lại.

| File | Lo việc | Dòng |
| --- | --- | --- |
| `src/contracts/event.ts` | Hình dạng của một việc đã làm | 33 |
| `src/contracts/item.ts` | Khuôn chung cho bài của 100 dạng, 10 khung | 81 |
| `src/contracts/content.ts` | Đề, câu hỏi, từ, bài ngữ pháp, tập truyện | 65 |
| `src/contracts/state.ts` | Thẻ, tổng ngày, buổi học, cài đặt, nhật ký lỗi | 50 |
| `src/contracts/job.ts`, `page.ts` | Một việc trong hàng đợi, một trang danh sách | 21 |
| `src/core/id.ts` | Mã việc luôn tiến, không trùng | 11 |
| `src/core/levels.ts` | Bậc và nhóm của một điểm yếu, tính cộng dồn | 73 |
| `src/core/grade.ts` | Chấm mọi bài máy tự chấm được | 67 |
| `src/core/quota.ts` | Nhịp gọi AI, hạn mức ngày, giờ mở lại | 39 |
| `src/core/errors.ts` | Hai loại lỗi Later và Never | 10 |
| `src/data/db.ts` | 20 ngăn, chỉ mục, mở và nâng cấp kho | 143 |
| `src/data/page.ts` | Lấy một trang | 36 |
| `src/data/record.ts` | Ghi việc vừa làm, nhận việc từ máy khác | 73 |
| `src/jobs/queue.ts` | Hàng đợi | 112 |
| `src/ai/ask.ts`, `gemini.ts` | Cửa gọi AI, đổi lỗi của Gemini | 89 |
| `src/ui/List.svelte` | Danh sách dài cuộn êm | 53 |
| `src/app/Shell.svelte`, `rooms.ts` | Vỏ app, tách phòng, bắt lỗi từng phòng | 27 |
| `src/sw.js` | Mở app không cần mạng | 29 |
| `src/worker.ts`, `calc.ts` | Luồng phụ và cách gọi | 51 |
| `tools/check-imports.ts` | Canh luật ai gọi ai | 42 |

### Ba đoạn hay phải dùng

```ts
// Ghi một việc vừa làm. Bậc của điểm và tổng của ngày tự cộng theo.
await record({ day, kind: 'answer', point: 'grammar:he-she-s', via: 'read', ok: 0, ref: 'q:1042', ms: 9100 })

// Lấy hai trang liền nhau của một chủ đề.
const first = await page(db, 'words', 'topic', ['office'])
const second = await page(db, 'words', 'topic', ['office'], { after: first.after })

// Xếp việc đẩy lên Drive sau 5 phút. Gọi bao nhiêu lần cũng chỉ có một việc trong hàng.
await queue.add({ once: 'drive-push', lane: 'net', kind: 'drive-push', data: null, runAt: Date.now() + 3e5 })
```

Đoạn quan trọng nhất của hàng đợi: kết quả và việc xoá khỏi hàng nằm trong một lần ghi, và chỉ người đang giữ việc mới được ghi.

```ts
async function finish(job: Job, events: StudyEvent[]) {
    const tx = db.transaction(['jobs', 'events', 'points', 'days'], 'readwrite')
    const jobs = tx.objectStore('jobs')
    const cur = await jobs.get(job.id)
    // Hết hạn giữ mà tab khác đã làm thì bỏ kết quả của mình.
    if (cur && cur.lease === job.lease) {
        await apply(tx as unknown as LearnTx, events)
        const next: Job = { ...cur, state: 'wait', tries: 0, runAt: now(), again: undefined }
        await (cur.again ? jobs.put(next) : jobs.delete(job.id))
    }
    await tx.done
}
```

### Đã thử gì

| Phần | Thử thế nào |
| --- | --- |
| Gộp hai máy | 25 cặp máy học lệch nhau, có bỏ việc cũ, nhận trùng, nhận sai thứ tự |
| Tính cộng dồn | 300 lịch sử ngẫu nhiên, so với tính lại từ đầu |
| Hàng đợi | 1.200 việc, hai tab, 543 lần tắt máy đột ngột |
| Phân trang | Năm cỡ trang, hai chiều, hạng trùng nhau, dòng mới chen vào |
| Kho | Nâng cấp từ bản cũ, xếp đúng Sổ lỗi |
| Gọi AI | Cache, câu trùng, sai hình dạng, chừa hạn mức, năm kiểu lỗi của Gemini |
| 10 khung bài | 13 bài mẫu, khung nào cũng qua khuôn, máy chấm đúng |
| Chạy thật trong Chrome | Mạng treo, bản mới giữa chừng, phòng hỏng, cuộn 6.000 dòng |

**Chưa thử:** iPhone thật, Gemini và Azure thật, Drive thật. Ba thứ này cần máy và khoá của bạn, làm trong tháng 1 và tháng 3.

**Chưa viết:** bộ trộn, chọn bài hôm nay, lịch ôn thẻ, Azure, Drive, chép dữ liệu cũ sang, màn hình của 10 khung và các phòng.

---

# G. Làm app và kiểm tra

## 60. Thứ tự làm theo tháng

Mỗi tháng thêm đúng một mảng vào app đang chạy, không có ngày chuyển nhà. Học trước, code sau, mỗi tuần khoảng 4 đến 6 giờ code.

| Tháng | Làm | Xong khi |
| --- | --- | --- |
| 1 | **Dựng nền:** TypeScript, service worker mới, kho mới và chép dữ liệu cũ sang, phân trang, hàng đợi, Drive. Gỡ màn nghe, chép chính tả và ảnh, giữ lời thoại dạng chữ. Nạp lịch 52 tuần. Từng tuần ở mục 58 | Mạng treo vẫn mở dưới 1 giây, thấy đúng tuần. Số câu, số lần nói, số thẻ khớp kho cũ |
| 2 | Sổ lỗi gom từ đề, ngữ pháp và lần nói đang có. Phiếu ghi nghe ngoài. **Bốn khung bài đầu, 20 dạng.** Tết nghỉ | Một lỗi ở đề và lúc nói nằm chung một dòng. Thêm dạng thứ 21 không phải viết màn hình |
| 3 | Nói nấc 1 và 2, nút Bí, chép lời hai máy, sửa 3 lỗi, kể lại. **Quillport chạy trong phòng nói.** Thêm 18 dạng | 7 ngày liền không mở Gemini web. Chơi xong một tập, tuần sau AI nhớ đúng |
| 4 | Thẻ năm bậc, kho 8.000 mục, từ điển, kiểm tra từ. Thêm 18 dạng, phần lớn là trò từ vựng. 30 câu phỏng vấn dạng thẻ | Mỗi ngày tự có 15 thẻ mới, đủ 8.000 mục trong kho |
| 5 | **Bộ trộn,** nút Bắt đầu, Món lạ. Xưởng soạn bài, đề đọc tự soạn, giấy tờ cho tập truyện. Mini test, tự trộn đề. Thêm 18 dạng | 14 ngày không phải tự chọn bài, không buổi nào giống buổi nào |
| 6 | Phòng viết bốn bước, kho mẫu. Kho ngữ pháp đủ 2.800 câu. Phát âm. Thêm 11 dạng, đủ cả 44 dạng của bảng xoay | Mỗi tuần một bài viết, lỗi vào chung Sổ lỗi |
| 7 | Phòng đọc, truyện mỗi tối, nấc 3, sửa nhanh, hỏi về câu này. Thêm 9 dạng, có Ra lệnh dựng màn hình | Đọc một trang docs lạ, chạm không quá 5 từ |
| 8 | Phòng phỏng vấn đủ, dán tin tuyển dụng, các công cụ còn lại. 6 dạng cuối, đủ 100 | Phỏng vấn thử 20 phút |
| 9 | Luyện thi: thời gian từng câu, chia giờ, đủ 20 kiểu kiểm tra | Biết câu nào ngốn giờ mà vẫn sai |
| 10 và 11 | **Khoá tính năng,** chỉ sửa lỗi để ôn thi | Không có gì mới từ 4/10 tới khi thi |
| 12 | Tổng kết năm, in Cuốn sách về tôi, xuất toàn bộ, plan 2028 | Mở lại được cả năm từ một file |

### Dạng bài mở theo tháng

10 khung là phần nặng, mỗi dạng sau đó chỉ là dữ liệu. Riêng bốn khung của tháng 2 đã đủ chỗ cho 42 dạng.

| Tháng | Khung mới | Dạng mở | Cộng dồn |
| --- | --- | --- | --- |
| 2 | Chọn, Gõ ngắn, Xếp, Chạm vào chữ | Điền khuyết có chọn. Điền khuyết tự gõ. Chữ mất nửa. Chuỗi đổi câu. Xếp từ thành câu. Tìm kẻ gian. Đúng bốn lỗi. Một chữ đổi nghĩa. Dòng thời gian. Thang lịch sự. Chọn nghĩa trong câu. Thang độ. Cây họ từ. Cặp dễ nhầm. Câu hỏi kiểu thi. Tô bằng chứng. Tìm mâu thuẫn. Vụ án. Đúng sai không nói. Trùm cuối tuần | 20 |
| 3 | Nói, Gõ dài | Phản xạ 3 giây. Một phút không ngừng. Kể hai lần. Kể ngược. Đóng vai. Rút ba lá. Cấm nói. Hai mươi câu hỏi. Thương lượng. Người nghe khó tính. Truyền tin. Báo tiến độ từ việc thật. Hỏi Anh gõ Anh. Hỏi Việt đáp Anh. Việt sang Anh. Tự tìm luật. Bậc thang câu. Câu trả lời tìm câu hỏi | 38 |
| 4 | Nối, Điền bảng | Nối từ với nghĩa. Nối cặp đôi. Kẻ lạc loài. Đoán nghĩa từ văn cảnh. Định nghĩa ngược. Ô chữ của tuần. Đoán từ sáu lượt. Túi từ. Cấm từ dễ. Ba giỏ. Từ của tôi. Từ hai đời. Câu cửa miệng. 60 giây một chủ đề. Điền đoạn. Đặt cược. Dịch ngược. Nhìn rồi che | 56 |
| 5 | Chat, Sân khấu | Trả lời chat. Email phải được việc. Một ý ba người đọc. Ai viết câu này. Ghép email vỡ. Câu kế tiếp. Sửa bảng theo email. Săn thông tin. Đọc rồi quyết. Truyện rẽ nhánh. Người phiên dịch. Bảng rời. Năm lần vì sao. Làm theo lời. Bạn là thầy. Phòng kín. Sinh tồn. Đấu với mình tháng trước | 74 |
| 6 | Không | Cắt câu. Nối hai câu. Đổi người kể. Đổi thời. Ghi chú thành câu. Viết tiếp câu. Trói tay. Báo bug. Ra đề cho AI. Bán món dở. Đứng về phía sai | 85 |
| 7 | Không | Đặt tên đoạn. Đoán trước khi đọc. Chữ chạy mất. Đọc yêu cầu chọn code. Đọc changelog. Commit và pull request. Giải thích code. Ra lệnh dựng màn hình. Thư cho mình | 94 |
| 8 | Không | Hai thật một dối. Phỏng vấn ngược. Đồng nghiệp từng chữ. Viết nối. Nói cách khác. Toà án | 100 |

Tập truyện nào gặp dạng chưa mở thì vẫn chơi được trong phòng nói, bằng lời dặn của dạng đó ở mục 42.

**Nếu hụt giờ code:** tháng 1 đến 5 là phần bắt buộc. Từ tháng 6 trở đi, mảng nào chưa kịp thì làm tạm theo mục 64.

## 61. Bốn cửa kiểm tra

Mỗi cửa có con số và việc phải làm khi không đạt. Không đạt không phải là thua, chỉ là đổi cách.

| Cửa | Ngày | Đạt khi | Không đạt thì |
| --- | --- | --- | --- |
| 1 | 28/3 | Học ít nhất 8 trên 10 tuần. Đúng nhiều hơn đề đầu vào ít nhất 3 điểm phần trăm. Có ít nhất 2 loại tình huống ở nấc 2 | Lấy buổi 30 phút làm chuẩn, học lại 4 bài ngữ pháp yếu nhất trong 2 tuần đầu chặng 2 |
| 2 | 4/7 | Tăng ít nhất 6 điểm phần trăm so với đầu vào. Mở miệng dưới 4 giây. Từng nói với người thật ít nhất 2 lần | Nghe yếu thì tăng nghe ngoài lên 30 phút, bớt 10 phút đọc. Nói yếu thì thứ Tư thành buổi nói trọn |
| 3 | 3/10 | Tăng ít nhất 9 điểm phần trăm. Phỏng vấn thử 20 phút không bấm Bí | Tính lại mốc thi. Điểm chưa tới thì giữ ngày 18/12 làm ngày chính |
| 4 | 24/10 | Hai đề thật liền đạt 700 | Thi 18/12, tuần 46 đến 50 vẫn ôn |

Tỉ lệ đúng tăng bao nhiêu là ước theo số giờ học, không phải số của ETS.

## 62. Chỗ có thể sai

| Chỗ | Biết sai khi nào | Lúc đó |
| --- | --- | --- |
| Máy chép lời tự sửa hộ bạn | Nói 15 câu cố ý sai, bản chữ giữ chưa tới 10 | Chỉ ghi chỗ bí và câu sai trong đề, bỏ bắt lỗi ngữ pháp khi nói |
| 80 phút một ngày là quá dài | Hai tuần đầu bỏ quá 4 buổi | Lấy buổi 30 phút làm chuẩn |
| Nói nhiều mà điểm đứng yên | Hai đề thử liền không tăng | Chuyển 10 phút từ nói sang mổ câu sai |
| Điểm tăng mà vẫn ngại nói | Tới 28/3 vẫn ở nấc 1 | Thứ Tư thành buổi nói trọn |
| Ôn thẻ quá 25 phút mỗi ngày ở mức Vừa | Ba ngày liền vượt | Tự xuống mức Nhẹ một tuần, chuyển bớt từ sang loại chỉ cần nhận ra |
| Nói với AI được, gặp người thì run | Lần đầu nói với người thật | Tăng số buổi người thật, bớt buổi AI |
| Google bỏ bậc miễn phí | App báo lỗi hạn mức | Nấc 1 và 2 dán tay, vẫn học đủ |
| Mải code quên học | Tuần nào code nhiều giờ hơn học | Tuần sau không code |
| Quên luyện nghe vì nằm ngoài web | Hai tuần liền dưới 60 phút | Nút Bắt đầu nhắc nghe trước, gắn với lúc đi đường cố định |
| Đề tự soạn dễ hơn đề thật | Đề thật thấp hơn đề luyện trên 8 điểm phần trăm | Bớt đề tự soạn, dùng khung đề khó hơn |
| Chơi vui mà điểm đứng yên | Hai đề thử liền không tăng, giờ học vẫn đủ | Tăng phần lấy từ Sổ lỗi từ 6 lên 8, bỏ món lạ một tháng |
| Dạng nào cũng thấy giống nhau | Bấm bỏ qua trên 5 lần một tuần | Tắt nửa số dạng, tự chế 3 dạng theo ý mình |
| Truyện nhạt dần | Hai tập liền bạn bấm bỏ qua | Nhảy thẳng tới tập đầu mùa sau, hoặc tắt truyện |
| AI chơi sai luật | Lộ đáp án, đổi con số giữa chừng | Web giữ luật, AI chỉ viết lời, như ở mục 7 |
| Chép dữ liệu cũ sang bị thiếu | Ba con số đếm lệch nhau | Giữ kho cũ, app cũ vẫn chạy, sửa rồi chép lại |
| Sửa nền kéo dài, bỏ học | Tới 31/1 chưa xong kho mới | Dừng chuyển kho, làm Sổ lỗi trên app cũ |
| Chán giữa năm | Hai tuần liền dưới 4 ngày | Một tuần chỉ học buổi tự chọn, rồi quay lại |

## 63. Không làm

- Phát bài nghe, file tiếng, ảnh, video trong web.
- Gọi thoại trực tiếp trong web.
- Tài khoản, cộng đồng, bảng xếp hạng, bán khoá học.
- IELTS và các kỳ thi khác trong năm 2027.
- Huy hiệu, cửa hàng đổi điểm, trang trí nhân vật. Vui phải nằm trong bài, không nằm ở phần thưởng.
- Tự đoán điểm 990 hay chấm "bạn đạt 87%".
- Tự điều khiển trang Gemini web, dễ hỏng và có thể ảnh hưởng tài khoản Google.
- Chạy AI nặng trên điện thoại.

## 64. Bắt đầu học từ 4/1, chưa cần app mới

| Phần | Làm tạm bằng |
| --- | --- |
| Hôm nay học gì | Bảng tuần ở mục 4 và lịch ở mục 29 |
| Đọc | Màn Luyện đề hiện tại, chỉ chọn Part 5, 6, 7 |
| Mổ câu sai | Xem lại câu sai, mở bài ngữ pháp liên quan |
| Nói | Gemini Live trong app Gemini trên điện thoại, dùng lời dặn ở cuối mục này |
| Sổ lỗi | Lưu câu đúng vào màn Câu đã lưu |
| Thẻ | Ôn câu đã lưu, chế độ rảnh tay đang có |
| Viết | Gõ vào Gemini web với lời dặn số 11 ở mục 42 |
| Nghe | Sách ETS, VOA ở ngoài, ghi số câu đúng vào ghi chú |
| Tập Quillport thứ Bảy | Gemini, tập 1 dán lời dặn ngay dưới đây, tập sau dùng lời dặn số 13 ở mục 42 |
| Dạng bài mới | Gemini, lời dặn số 14 đến 23 ở mục 42 |
| Món lạ | Bốc một số từ 1 đến 100, chơi dạng mang số đó ở mục 7 |

### Chơi ngay tối nay: Quillport, tập 1

Dán nguyên khối này vào Gemini, không phải điền gì. Gõ hay nói đều được. Khoảng 15 phút. Bí thì gõ HELP rồi viết ý đó bằng tiếng Việt.

```text
Let's play an office story. I am an English learner, level TOEIC 550, and I am the hero.

World: Quillport, a 14-person company that rents chairs, stages, lights and tents for events. I am the new web developer.
People: Maya, warm team lead who asks why. Owen, senior developer, short and dry. Priya, product manager, fast,
always changing her mind. Sam, warehouse and trucks, funny, full of numbers, always hungry.
Leo, an intern who is also learning English.

Episode 1. It is 9:00 a.m. on my first day. Nobody remembered I was coming. My desk has no chair, no laptop and no badge.
I win if, before 11:00, I have met all five people and I have a chair, a laptop and a badge.
Secretly decide now who knows where each thing is. Nobody tells me unless I ask the right person.

Rules:
- Play everyone except me. One person speaks at a time, two short sentences at most, simple words.
- Start every message with the time and what I have so far. Each message I send takes 8 minutes in the story.
- If my message is unclear or rude, react like a real person. If I ask for the wrong thing, give me the wrong thing.
- Never correct my English during the story.
- If I write HELP and then a Vietnamese sentence, step out of the story and give me one short English sentence I can use.
  HELP takes no time in the story. Any other Vietnamese makes everyone look confused.
- Make me need these: Nice to meet you. I work on. Do you know where. Who has the.
- When I win, or when it is 11:00, stop. Then write: the result in one sentence, four short chat messages for next Monday,
  five short memory lines about me, and at most 3 of my mistakes
  in the form: said => correct => reason in simple Vietnamese.

Start now. Maya sees me at the door.
```

Chơi xong thì cất năm dòng nhớ lại, tuần sau dán vào tập 2.

### Bạn nói chuyện tạm, dùng cho các ngày trong tuần

```text
You are my English speaking partner. My level is about TOEIC 550 and I freeze when I speak.
Situation: [tình huống của tuần]
Rules:
- Ask one short question at a time, then wait. Never speak more than two short sentences.
- If I use Vietnamese, give me one short English sentence for it and let me repeat it.
- Do not correct me while I am talking.
- Make me use these: [điểm ngữ pháp của tuần], [cụm từ 1], [cụm từ 2]
After I say "stop", list only my 3 most important mistakes.
For each one write: what I said, the correct sentence, and the reason in Vietnamese.
```

## 65. Tuần này, 28/12 đến 3/1

1. **Hỏi trường** có đòi chứng chỉ tiếng Anh để tốt nghiệp không. Câu trả lời quyết định thi tháng 6 hay tháng 11.
2. **Thử máy chép lời,** chưa cần code: thu 15 câu cố ý sai trong một file, đưa lên Gemini web với lời dặn số 1 ở mục 42. Đếm xem giữ được mấy chỗ sai.
3. **Nói thử 10 phút** với Gemini Live bằng lời dặn ở mục 64.
4. **Chuẩn bị hai quyển ETS có file nghe,** một để luyện nghe ngoài, một để dành đo, chưa mở ra xem.
5. **Viết 3 dòng vì sao học,** cất vào app hoặc ghi chú.
6. **Chơi thử bốn thứ, mỗi thứ 10 đến 15 phút:** tập 1 ở mục 64, rồi Cấm nói, Thương lượng, Người phiên dịch ở mục 42. Cho mỗi thứ một điểm vui từ 1 đến 5. Dạng nào dưới 3 thì cho ra ít lại, dạng nào 5 thì đẩy lên tháng 3.
