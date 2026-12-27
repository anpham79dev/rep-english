<script>
    import { app } from '../app.svelte.js'
    import { VERSION } from '../lib/labels.js'
    import { startTour } from '../lib/tour.js'
    import StepPage from '../components/StepPage.svelte'

    const showTour = () => {
        app.close()
        startTour()
    }
</script>

<StepPage title="EnglishGym dùng thế nào" hint="Mỗi ngày bốn việc: nghe, đọc, nói và viết. Mở màn Hôm nay rồi bấm nút cam. Ngày bận làm một việc cũng được, phần còn lại để hôm sau." action="Chỉ tôi từng bước" onaction={showTour}>
    <h3>Nghe và đọc: luyện đề ETS</h3>
    <p>Đề 200 câu chia thành 4 phần nghe và 4 phần đọc, mỗi ngày làm một phần. App bấm giờ, chấm điểm và cho biết Part nào hay sai. Bôi đen một chữ trong bài để tô, ghi chú hoặc lưu từ.</p>
    <h3>Nói: mỗi đề học trong 3 ngày</h3>
    <ol class="numbered">
        <li><h3>Nói lần đầu</h3><p>Nói 1 đến 2 phút, quên từ nào thì nói từ đó bằng tiếng Việt. Gửi bản ghi cho Gemini, rồi dán câu trả lời về app.</p></li>
        <li><h3>Nghe và đọc</h3><p>Nghe một bài mẫu cùng đề, học 4 từ mới, rồi nói lại đề đó.</p></li>
        <li><h3>Nói trọn</h3><p>Nói hết giờ mà không nhìn bài. Hôm sau sang đề mới, dù đạt hay chưa.</p></li>
    </ol>
    <h3>Viết và thi nói theo dạng TOEIC</h3>
    <p>Mở Luyện đề, chọn Nói hoặc Viết. App đếm giờ từng câu như thi thật. Làm xong thì chép lời nhắn sang Gemini, rồi dán câu trả lời về để lưu điểm.</p>
    <h3>Từ hay gặp trong app</h3>
    <dl class="rules">
        <dt>Bí</dt><dd>Chỗ bạn quên từ và phải chen tiếng Việt. Số chỗ bí giảm dần là bạn đang tiến bộ.</dd>
        <dt>Đạt</dt><dd>Nói đủ giờ ở ngày 3 mà bí tối đa 1 chỗ.</dd>
        <dt>Câu đã lưu</dt><dd>Câu Gemini sửa cho bạn, câu ngữ pháp và từ mới. App tự nhắc ôn đúng ngày.</dd>
    </dl>
    <p class="notice">Lỡ một ngày thì hôm sau app đưa lại đúng buổi đó, bạn không phải học dồn.</p>
    <p class="muted small">Phiên bản {VERSION}</p>
</StepPage>
