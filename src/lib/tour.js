// Tour chỉ từng chỗ trên màn hình thật, đi qua mọi tab.
import { tick } from 'svelte'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import { app } from '../app.svelte.js'

const STEPS = [
    ['home', '.skills', 'Mỗi ngày bốn việc', 'Nghe, đọc, nói, viết, mỗi kĩ năng một việc. Nút cam là việc nên làm trước. Ngày bận làm một việc cũng được, phần còn lại để hôm sau.'],
    ['home', '.todo', 'Các bước của buổi nói', 'Bước nào xong thì có dấu tích. Bấm vào một bước để mở thẳng bước đó.'],
    ['home', '.days', 'Mỗi đề nói học 3 ngày', 'Ngày 1 nói thử, ngày 2 nghe và đọc bài mẫu, ngày 3 nói trọn mà không nhìn bài.'],
    ['home', '.week', 'Tuần này đã học mấy ngày', 'Dấu tích là đủ bốn kĩ năng, 1/4 đến 3/4 là mới học một phần, dấu gạch là ngày không học.'],
    ['exams', '.page-head', 'Luyện đề ETS', 'Thêm đề bạn có, gồm file nghe, PDF và đáp án. Bấm vào một đề để chọn phần muốn làm, hoặc thi thật cả đề.'],
    ['exams', '.tabs', 'Bốn kiểu luyện', 'Nghe và đọc có chấm điểm ngay. Nói và viết theo dạng TOEIC, làm xong nhờ Gemini chấm. Chép chính tả để luyện tai.'],
    ['topics', '.topic-list button', 'Xem lại từng đề', 'Bấm vào một đề để xem số chỗ bí qua từng ngày. Bí là chỗ quên từ, phải chen tiếng Việt.'],
    ['grammar', '.groups .panel', 'Ngữ pháp để tra khi cần', 'Mỗi bài có công thức, lỗi hay gặp và 4 câu luyện nói.'],
    ['stats', 'main > :nth-child(2)', 'Xem mình sai ở đâu', 'Biểu đồ đúng sai theo ngày, Part hay sai, điểm nói và viết, bài ngữ pháp hay sai và số chỗ bí.'],
    ['sentences', '.page-head', 'Câu đã lưu', 'Câu Gemini sửa cho bạn, câu ngữ pháp và từ bạn lưu khi làm đề nằm ở đây. App tự nhắc ôn đúng ngày.'],
    ['sentences', 'main > .panel:last-child', 'Mỗi tuần sao lưu một lần', 'Dữ liệu chỉ nằm trên máy này. Lưu một file ra chỗ khác để không bị mất.'],
    ['home', '.head-actions', 'Quên thì xem lại ở đây', 'Lịch cho biết ngày nào học đề nào. Cách dùng mở lại phần hướng dẫn này.'],
]

export async function startTour() {
    app.goTo('home')
    await tick()
    // Màn Hôm nay đổi theo ngày, chỗ nào không có thì bỏ qua.
    const steps = STEPS.filter(([screen, element]) => screen !== 'home' || document.querySelector(element))
    const move = async (tour, by) => {
        const index = tour.getActiveIndex() + by
        if (!steps[index]) return by > 0 && tour.destroy()
        if (app.screen !== steps[index][0]) app.goTo(steps[index][0])
        await tick()
        tour.moveTo(index)
    }
    driver({
        steps: steps.map(([, element, title, description]) => ({ element, popover: { title, description } })),
        popoverClass: 'tour',
        showProgress: true,
        progressText: '{{current}} trên {{total}}',
        nextBtnText: 'Tiếp',
        prevBtnText: 'Quay lại',
        doneBtnText: 'Xong',
        closeBtnLabel: 'Đóng hướng dẫn',
        stageRadius: 14,
        scrollIntoView: { block: 'center' },
        animate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
        disableActiveInteraction: true,
        overlayClickBehavior: 'none',
        onNextClick: (_, __, { driver: tour }) => move(tour, 1),
        onPrevClick: (_, __, { driver: tour }) => move(tour, -1),
        onPopoverRender: ({ closeButton }) => (closeButton.innerHTML = '<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#x" /></svg>'),
    }).drive()
}
