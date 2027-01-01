import type { Exercise } from '../types'

/**
 * THƯ VIỆN BÀI TẬP
 *
 * Thay video cho một bài:
 *  - Video 3D cho nam và nữ: xem `src/data/guideVideos.ts`. App tự chọn bản theo giới tính trong hồ sơ.
 *  - Dùng video riêng: chép file vào `public/videos/`, rồi thêm `videoFile: 'videos/<id>.mp4'`.
 *    Khi có `videoFile`, app phát file đó thay cho video 3D.
 *  - Link YouTube: sửa `videoUrl` (dán nguyên link từ thanh địa chỉ hoặc nút Chia sẻ).
 */
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`

export const EXERCISES: Exercise[] = [
  // ───────── Ngực ─────────
  {
    id: 'bench-press', nameVi: 'Đẩy ngực ngang tạ đòn', nameEn: 'Barbell Bench Press',
    gender: 'both', goal: 'bulk', muscle: 'Ngực', secondary: 'Vai trước, tay sau', equipment: 'Tạ đòn', difficulty: 'Trung bình',
    steps: [
      'Nằm sao cho mắt ngay dưới thanh đòn, hai bàn chân đặt chắc trên sàn.',
      'Ép hai bả vai về sau và xuống dưới, nắm đòn rộng hơn vai một chút.',
      'Hạ đòn có kiểm soát xuống giữa ngực, khuỷu tay chếch khoảng 45–70 độ so với thân.',
      'Đẩy đòn lên theo đường hơi chéo về phía vai, thở ra khi đẩy.',
    ],
    cautions: ['Nhờ người đỡ tạ hoặc dùng chốt an toàn khi tập nặng.', 'Không nảy đòn trên ngực và không nhấc mông khỏi ghế.'],
    videoUrl: yt('QQYaRhMLDuo'),
  },
  {
    id: 'incline-db-press', nameVi: 'Đẩy ngực dốc lên tạ đơn', nameEn: 'Incline Dumbbell Press',
    gender: 'both', goal: 'both', muscle: 'Ngực', secondary: 'Vai trước, tay sau', equipment: 'Tạ đơn', difficulty: 'Trung bình',
    steps: [
      'Chỉnh ghế dốc khoảng 30 độ, đặt tạ lên đùi rồi ngả người ra.',
      'Ép bả vai vào ghế, đưa tạ lên ngang ngực trên.',
      'Đẩy tạ lên cho đến khi tay gần thẳng, hai tạ tiến gần nhau.',
      'Hạ chậm 2–3 giây đến khi cảm nhận ngực trên căng.',
    ],
    cautions: ['Ghế dốc quá 45 độ sẽ dồn lực sang vai.', 'Giữ cổ tay thẳng, không để tạ ngả ra sau.'],
    videoUrl: yt('KS-MlpUpqUo'),
  },
  {
    id: 'pec-deck', nameVi: 'Ép ngực với máy', nameEn: 'Pec Deck Fly',
    gender: 'both', goal: 'both', muscle: 'Ngực', secondary: 'Vai trước', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Chỉnh yên để tay cầm ngang giữa ngực, lưng áp sát đệm.',
      'Giữ khuỷu tay hơi cong cố định suốt động tác.',
      'Ép hai tay lại phía trước, siết ngực 1 giây.',
      'Mở tay chậm đến khi ngực căng vừa phải.',
    ],
    cautions: ['Không mở tay quá xa về sau khiến khớp vai bị kéo.', 'Không nhún vai lên khi ép.'],
    videoUrl: yt('hZ0CGRaKwbQ'),
  },
  {
    id: 'push-up', nameVi: 'Hít đất', nameEn: 'Push-up',
    gender: 'both', goal: 'slim', muscle: 'Ngực', secondary: 'Tay sau, bụng', equipment: 'Bodyweight', difficulty: 'Cơ bản',
    steps: [
      'Chống tay rộng hơn vai một chút, thân thẳng từ đầu đến gót.',
      'Siết bụng và mông, hạ người đến khi ngực gần chạm sàn.',
      'Đẩy sàn để lên lại, thở ra khi đẩy.',
      'Nếu chưa đủ sức, chống gối hoặc đặt tay lên ghế cao.',
    ],
    cautions: ['Không để hông võng xuống hoặc nhô cao.', 'Khuỷu tay chếch khoảng 45 độ, không xòe ngang vai.'],
    videoUrl: yt('sRpMzXzTLLo'),
  },
  // ───────── Lưng ─────────
  {
    id: 'lat-pulldown', nameVi: 'Kéo xô trước ngực', nameEn: 'Lat Pulldown',
    gender: 'both', goal: 'both', muscle: 'Lưng', secondary: 'Tay trước, vai sau', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Chỉnh đệm giữ đùi, nắm thanh rộng hơn vai.',
      'Ưỡn ngực nhẹ, kéo bả vai xuống trước khi gập tay.',
      'Kéo thanh xuống ngực trên, nghĩ đến việc kéo khuỷu tay về túi quần.',
      'Thả chậm cho tay duỗi gần hết để xô giãn ra.',
    ],
    cautions: ['Không kéo thanh ra sau gáy.', 'Không ngả người ra sau để lấy đà.'],
    videoUrl: yt('DkwKrtM8yZE'),
  },
  {
    id: 'pull-up', nameVi: 'Hít xà đơn', nameEn: 'Pull-up',
    gender: 'male', goal: 'both', muscle: 'Lưng', secondary: 'Tay trước, bụng', equipment: 'Bodyweight', difficulty: 'Nâng cao',
    steps: [
      'Nắm xà rộng hơn vai, lòng bàn tay hướng ra trước.',
      'Hạ bả vai xuống, siết bụng để thân không đung đưa.',
      'Kéo ngực về phía xà cho đến khi cằm qua xà.',
      'Hạ xuống chậm đến khi tay gần thẳng. Dùng dây kháng lực hỗ trợ nếu chưa kéo được.',
    ],
    cautions: ['Không đạp chân lấy đà.', 'Không thả rơi người ở cuối động tác vì dễ đau vai và khuỷu.'],
    videoUrl: yt('DhZc87sG1Rs'),
  },
  {
    id: 'barbell-row', nameVi: 'Chèo lưng tạ đòn', nameEn: 'Barbell Row',
    gender: 'both', goal: 'bulk', muscle: 'Lưng', secondary: 'Tay trước, lưng dưới', equipment: 'Tạ đòn', difficulty: 'Trung bình',
    steps: [
      'Đẩy hông ra sau, gập người khoảng 45 độ, lưng thẳng.',
      'Để đòn treo thẳng dưới vai, siết bụng.',
      'Kéo đòn về vùng rốn, ép hai bả vai lại 1 giây.',
      'Hạ chậm, giữ nguyên góc thân người.',
    ],
    cautions: ['Lưng bị cong thì giảm tạ ngay.', 'Không nhấc thân lên xuống để giật tạ.'],
    videoUrl: yt('IDLbEyhMd2s'),
  },
  {
    id: 'cable-row', nameVi: 'Kéo cáp ngồi', nameEn: 'Seated Cable Row',
    gender: 'both', goal: 'both', muscle: 'Lưng', secondary: 'Tay trước, vai sau', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Ngồi thẳng lưng, gối hơi cong, chân đạp vững.',
      'Kéo tay cầm về bụng, khuỷu tay đi sát thân.',
      'Ép bả vai lại 1 giây.',
      'Duỗi tay chậm, để bả vai trượt ra trước mà lưng vẫn thẳng.',
    ],
    cautions: ['Không đu người ra trước và ra sau.', 'Không nhún vai khi kéo.'],
    videoUrl: yt('lJoozxC0Rns'),
  },
  {
    id: 'one-arm-row', nameVi: 'Chèo tạ đơn một tay', nameEn: 'One-Arm Dumbbell Row',
    gender: 'both', goal: 'both', muscle: 'Lưng', secondary: 'Tay trước, vai sau', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Chống một tay và một gối lên ghế, lưng song song sàn.',
      'Để tạ treo thẳng dưới vai.',
      'Kéo tạ về phía hông, khuỷu tay sát thân.',
      'Hạ chậm đến khi xô giãn hết, tập đủ rồi đổi bên.',
    ],
    cautions: ['Không xoay thân để kéo tạ lên.', 'Giữ cổ thẳng hàng với lưng.'],
    videoUrl: yt('LIp_HCgtmo4'),
  },
  {
    id: 'deadlift', nameVi: 'Kéo tạ từ sàn', nameEn: 'Conventional Deadlift',
    gender: 'both', goal: 'bulk', muscle: 'Lưng', secondary: 'Mông, đùi sau, cẳng tay', equipment: 'Tạ đòn', difficulty: 'Nâng cao',
    steps: [
      'Đứng rộng bằng hông, đòn nằm trên giữa bàn chân.',
      'Gập hông nắm đòn, hạ gối cho đến khi ống chân chạm đòn, ưỡn ngực.',
      'Hít sâu, siết bụng, đạp sàn để nâng đòn sát ống chân.',
      'Đứng thẳng, siết mông. Đẩy hông ra sau để hạ đòn.',
    ],
    cautions: ['Lưng luôn thẳng, cong lưng là dừng hiệp.', 'Không ngả người ra sau khi đứng thẳng.', 'Người mới nên học kỹ thuật với tạ nhẹ trước.'],
    videoUrl: yt('lRb7H7GXCLw'),
  },
  // ───────── Chân ─────────
  {
    id: 'squat', nameVi: 'Gánh tạ đòn', nameEn: 'Barbell Back Squat',
    gender: 'both', goal: 'bulk', muscle: 'Chân', secondary: 'Mông, bụng, lưng dưới', equipment: 'Tạ đòn', difficulty: 'Nâng cao',
    steps: [
      'Đặt đòn trên cơ cầu vai, chân rộng bằng vai, mũi chân hơi xoay ra.',
      'Hít sâu, siết bụng, hạ hông xuống giữa hai gót.',
      'Xuống đến khi đùi ít nhất song song sàn nếu giữ được lưng thẳng.',
      'Đạp cả bàn chân để đứng lên, gối mở theo hướng mũi chân.',
    ],
    cautions: ['Chỉnh thanh an toàn trong khung trước khi tập.', 'Không để gối chụm vào trong hoặc nhấc gót.'],
    videoUrl: yt('qeJpP2nTzUw'),
  },
  {
    id: 'leg-press', nameVi: 'Đạp đùi với máy', nameEn: 'Leg Press',
    gender: 'both', goal: 'both', muscle: 'Chân', secondary: 'Mông', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Tựa sát lưng và mông vào ghế, đặt chân rộng bằng vai giữa bàn đạp.',
      'Mở chốt an toàn, hạ bàn đạp đến khi gối gập khoảng 90 độ.',
      'Đạp bằng cả bàn chân để đẩy lên.',
      'Dừng khi chân gần thẳng rồi lặp lại.',
    ],
    cautions: ['Không khóa thẳng gối ở trên cùng.', 'Không hạ sâu đến mức mông bị cuộn khỏi ghế.'],
    videoUrl: yt('ShBkmIclij8'),
  },
  {
    id: 'leg-extension', nameVi: 'Đá đùi trước với máy', nameEn: 'Leg Extension',
    gender: 'both', goal: 'both', muscle: 'Chân', secondary: 'Cô lập đùi trước', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Chỉnh lưng ghế để khớp gối thẳng hàng với trục máy.',
      'Đặt đệm ngay trên cổ chân, hai tay giữ tay cầm.',
      'Duỗi chân lên, siết đùi trước 1 giây.',
      'Hạ chậm trong 2–3 giây.',
    ],
    cautions: ['Không đá giật bằng đà.', 'Đau khớp gối thì giảm tạ hoặc rút ngắn biên độ.'],
    videoUrl: yt('ECt7bZ9zc4c'),
  },
  {
    id: 'leg-curl', nameVi: 'Móc đùi sau với máy', nameEn: 'Lying Leg Curl',
    gender: 'both', goal: 'both', muscle: 'Chân', secondary: 'Cô lập đùi sau', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Nằm sấp, gối vừa qua mép đệm, đệm chân nằm trên gót.',
      'Ép hông xuống ghế, siết bụng.',
      'Cuộn gót về phía mông, dừng 1 giây.',
      'Hạ chậm cho đến khi chân gần thẳng.',
    ],
    cautions: ['Không nhấc hông khỏi ghế.', 'Không để tạ rơi tự do khi hạ.'],
    videoUrl: yt('NlZeAGZ_YJw'),
  },
  {
    id: 'goblet-squat', nameVi: 'Squat ôm tạ đơn', nameEn: 'Dumbbell Goblet Squat',
    gender: 'both', goal: 'slim', muscle: 'Chân', secondary: 'Mông, bụng', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Ôm dọc một quả tạ sát ngực, chân rộng hơn vai một chút.',
      'Hạ hông xuống, khuỷu tay đi vào giữa hai gối.',
      'Giữ ngực cao, gót chạm sàn.',
      'Đạp sàn đứng lên, siết mông ở trên.',
    ],
    cautions: ['Không để lưng cong khi xuống sâu.', 'Gối đi cùng hướng mũi chân.'],
    videoUrl: yt('3O77G_yiFUw'),
  },
  {
    id: 'walking-lunge', nameVi: 'Bước chùng chân với tạ đơn', nameEn: 'Dumbbell Walking Lunge',
    gender: 'both', goal: 'both', muscle: 'Chân', secondary: 'Mông, bụng', equipment: 'Tạ đơn', difficulty: 'Trung bình',
    steps: [
      'Cầm hai tạ hai bên thân, đứng thẳng.',
      'Bước dài về trước, hạ gối sau gần chạm sàn.',
      'Đạp gót chân trước để đứng lên và bước tiếp chân kia.',
      'Số lần ghi trong lịch tính cho mỗi chân.',
    ],
    cautions: ['Bước quá ngắn khiến gối trước chịu lực nhiều.', 'Giữ thân thẳng, không đổ về trước.'],
    videoUrl: yt('I34ysEkPK7w'),
  },
  {
    id: 'calf-raise', nameVi: 'Nhón bắp chân với máy', nameEn: 'Standing Calf Raise',
    gender: 'both', goal: 'both', muscle: 'Chân', secondary: 'Cô lập bắp chân', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Đặt nửa trước bàn chân lên bục, vai dưới đệm máy.',
      'Hạ gót xuống thấp hơn bục để bắp chân giãn.',
      'Nhón lên cao nhất có thể, giữ 1 giây.',
      'Hạ chậm trong 2–3 giây.',
    ],
    cautions: ['Không nhún nảy ở đáy động tác.', 'Giữ gối gần thẳng nhưng không khóa cứng.'],
    videoUrl: yt('ucy86plaufg'),
  },
  // ───────── Mông ─────────
  {
    id: 'hip-thrust', nameVi: 'Đẩy hông với tạ đòn', nameEn: 'Barbell Hip Thrust',
    gender: 'both', goal: 'both', muscle: 'Mông', secondary: 'Đùi sau, bụng', equipment: 'Tạ đòn', difficulty: 'Trung bình',
    steps: [
      'Tựa mép dưới bả vai lên ghế, đặt đòn có đệm ngang hông.',
      'Chân rộng bằng hông, khi lên cao ống chân vuông góc với sàn.',
      'Đạp gót đẩy hông lên đến khi thân song song sàn, siết mông 1–2 giây.',
      'Hạ hông chậm, cằm hơi thu về ngực.',
    ],
    cautions: ['Không ưỡn lưng dưới ở đỉnh động tác.', 'Luôn dùng đệm lót đòn để không đau xương chậu.'],
    videoUrl: yt('-KN5zRSVLRs'),
  },
  {
    id: 'rdl', nameVi: 'Deadlift kiểu Romania', nameEn: 'Romanian Deadlift (RDL)',
    gender: 'both', goal: 'both', muscle: 'Mông', secondary: 'Đùi sau, lưng dưới', equipment: 'Tạ đòn', difficulty: 'Trung bình',
    steps: [
      'Đứng thẳng cầm đòn trước đùi, gối hơi cong.',
      'Đẩy hông ra sau, trượt đòn sát đùi xuống.',
      'Dừng khi đùi sau căng rõ, thường là dưới gối một chút.',
      'Đẩy hông về trước để đứng lên, siết mông.',
    ],
    cautions: ['Đây là động tác gập hông, không phải ngồi xuống.', 'Giữ lưng thẳng và đòn luôn sát chân.'],
    videoUrl: yt('nE4-LcQ9px4'),
  },
  {
    id: 'bulgarian', nameVi: 'Squat một chân gác ghế', nameEn: 'Bulgarian Split Squat',
    gender: 'both', goal: 'both', muscle: 'Mông', secondary: 'Đùi trước, bụng', equipment: 'Tạ đơn', difficulty: 'Nâng cao',
    steps: [
      'Gác mu bàn chân sau lên ghế, chân trước bước ra xa vừa đủ.',
      'Hơi nghiêng thân về trước để dồn lực vào mông.',
      'Hạ gối sau xuống gần sàn.',
      'Đạp gót chân trước để lên. Số lần ghi trong lịch tính cho mỗi chân.',
    ],
    cautions: ['Tập không tạ trước để quen thăng bằng.', 'Không để gối trước đổ vào trong.'],
    videoUrl: yt('YFLHDXeekVc'),
  },
  {
    id: 'glute-bridge', nameVi: 'Nâng hông trên sàn', nameEn: 'Glute Bridge',
    gender: 'both', goal: 'slim', muscle: 'Mông', secondary: 'Đùi sau, bụng', equipment: 'Bodyweight', difficulty: 'Cơ bản',
    steps: [
      'Nằm ngửa, gập gối, gót chân cách mông khoảng một gang tay.',
      'Ép lưng dưới xuống sàn, siết bụng.',
      'Đạp gót nâng hông đến khi vai, hông, gối thẳng hàng.',
      'Giữ 1–2 giây rồi hạ chậm.',
    ],
    cautions: ['Không đẩy hông quá cao làm ưỡn lưng.', 'Bị chuột rút đùi sau thì kéo gót gần mông hơn.'],
    videoUrl: yt('KI6fjDqGZh4'),
  },
  {
    id: 'cable-kickback', nameVi: 'Đá mông với cáp', nameEn: 'Cable Glute Kickback',
    gender: 'female', goal: 'both', muscle: 'Mông', secondary: 'Đùi sau', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Đeo dây vào cổ chân, hai tay giữ khung máy, người hơi nghiêng.',
      'Siết bụng, đá chân ra sau và hơi chếch ra ngoài.',
      'Dừng 1 giây ở điểm mông siết mạnh nhất.',
      'Đưa chân về chậm, tập đủ rồi đổi bên.',
    ],
    cautions: ['Không ưỡn lưng để đá cao hơn.', 'Dùng tạ vừa phải, không lấy đà.'],
    videoUrl: yt('VSgMyiOu0uE'),
  },
  {
    id: 'hip-abduction', nameVi: 'Mở hông với máy', nameEn: 'Seated Hip Abduction',
    gender: 'female', goal: 'both', muscle: 'Mông', secondary: 'Mông nhỡ, hông ngoài', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Ngồi sát lưng ghế, đệm nằm ở mặt ngoài gối.',
      'Mở hai gối ra hết biên độ thoải mái.',
      'Giữ 1 giây, cảm nhận phần mông bên.',
      'Khép lại chậm, không để tạ chạm nhau.',
    ],
    cautions: ['Không bật mở bằng đà.', 'Nếu đau khớp háng thì thu hẹp biên độ.'],
    videoUrl: yt('5O_Y9l__iao'),
  },
  // ───────── Vai ─────────
  {
    id: 'overhead-press', nameVi: 'Đẩy vai đứng tạ đòn', nameEn: 'Barbell Overhead Press',
    gender: 'male', goal: 'bulk', muscle: 'Vai', secondary: 'Tay sau, bụng', equipment: 'Tạ đòn', difficulty: 'Nâng cao',
    steps: [
      'Đặt đòn trước xương đòn, tay rộng hơn vai một chút.',
      'Siết mông và bụng, hơi ngả đầu ra sau cho đòn đi qua mặt.',
      'Đẩy đòn thẳng lên, đưa đầu trở lại khi đòn qua trán.',
      'Hạ chậm về ngực trên.',
    ],
    cautions: ['Ưỡn lưng nhiều nghĩa là tạ đang quá nặng.', 'Giữ cổ tay thẳng trên khuỷu tay.'],
    videoUrl: yt('ZXpdJOLNoWw'),
  },
  {
    id: 'db-shoulder-press', nameVi: 'Đẩy vai ngồi tạ đơn', nameEn: 'Seated Dumbbell Shoulder Press',
    gender: 'both', goal: 'both', muscle: 'Vai', secondary: 'Tay sau', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Ngồi ghế tựa gần thẳng đứng, tạ ngang tai.',
      'Khuỷu tay hơi đưa ra trước thân.',
      'Đẩy tạ lên đến khi tay gần thẳng.',
      'Hạ chậm về ngang tai.',
    ],
    cautions: ['Không ưỡn lưng rời khỏi ghế.', 'Không va hai tạ vào nhau ở trên cùng.'],
    videoUrl: yt('k7Xz1S7veU8'),
  },
  {
    id: 'lateral-raise', nameVi: 'Dang vai tạ đơn', nameEn: 'Dumbbell Lateral Raise',
    gender: 'both', goal: 'both', muscle: 'Vai', secondary: 'Cô lập vai giữa', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Đứng thẳng, tạ hai bên thân, khuỷu hơi cong.',
      'Dang tay ra hai bên và hơi chếch về trước.',
      'Dừng khi tay ngang vai.',
      'Hạ chậm trong 2–3 giây.',
    ],
    cautions: ['Không vung người để nâng tạ.', 'Không nhún vai lên tai.'],
    videoUrl: yt('qWgKDVb9lM8'),
  },
  {
    id: 'face-pull', nameVi: 'Kéo cáp về mặt', nameEn: 'Cable Face Pull',
    gender: 'both', goal: 'both', muscle: 'Vai', secondary: 'Vai sau, lưng trên', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Đặt ròng rọc ngang trán, dùng dây thừng đôi.',
      'Lùi lại một bước, tay duỗi thẳng.',
      'Kéo dây về hai bên tai, khuỷu tay cao và mở rộng.',
      'Ép bả vai 1 giây rồi trả về chậm.',
    ],
    cautions: ['Chọn tạ nhẹ để giữ đúng đường kéo.', 'Không ngả lưng ra sau.'],
    videoUrl: yt('eTCBSFlCJ_s'),
  },
  // ───────── Tay ─────────
  {
    id: 'barbell-curl', nameVi: 'Cuốn tay trước tạ đòn', nameEn: 'Barbell Biceps Curl',
    gender: 'male', goal: 'bulk', muscle: 'Tay', secondary: 'Cẳng tay', equipment: 'Tạ đòn', difficulty: 'Cơ bản',
    steps: [
      'Đứng thẳng, nắm đòn rộng bằng vai, lòng bàn tay hướng lên.',
      'Ép khuỷu tay sát thân.',
      'Cuốn đòn lên ngang ngực, siết tay trước.',
      'Hạ chậm đến khi tay gần thẳng.',
    ],
    cautions: ['Không đung đưa lưng để lấy đà.', 'Đau cổ tay thì đổi sang đòn cong EZ.'],
    videoUrl: yt('oTkpQrzRVRo'),
  },
  {
    id: 'hammer-curl', nameVi: 'Cuốn búa tạ đơn', nameEn: 'Dumbbell Hammer Curl',
    gender: 'both', goal: 'both', muscle: 'Tay', secondary: 'Cẳng tay', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Cầm tạ hai bên, lòng bàn tay hướng vào nhau.',
      'Giữ khuỷu tay cố định cạnh thân.',
      'Cuốn tạ lên đến gần vai.',
      'Hạ chậm, không xoay cổ tay.',
    ],
    cautions: ['Không đẩy khuỷu tay ra trước.', 'Không dùng lưng để nâng tạ.'],
    videoUrl: yt('CFBZ4jN1CMI'),
  },
  {
    id: 'triceps-pushdown', nameVi: 'Ép cáp tay sau', nameEn: 'Cable Triceps Pushdown',
    gender: 'both', goal: 'both', muscle: 'Tay', secondary: 'Cô lập tay sau', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Đứng gần máy, khuỷu tay sát thân, cẳng tay song song sàn.',
      'Ép tay cầm xuống đến khi tay thẳng.',
      'Siết tay sau 1 giây.',
      'Thả lên chậm đến khi khuỷu tay gập khoảng 90 độ.',
    ],
    cautions: ['Không để khuỷu tay trôi ra trước.', 'Không đổ người đè lên tạ.'],
    videoUrl: yt('ylk5P1FqdLE'),
  },
  {
    id: 'overhead-triceps', nameVi: 'Duỗi tay sau qua đầu', nameEn: 'Overhead Dumbbell Triceps Extension',
    gender: 'both', goal: 'both', muscle: 'Tay', secondary: 'Cô lập tay sau', equipment: 'Tạ đơn', difficulty: 'Cơ bản',
    steps: [
      'Hai tay ôm một quả tạ, đưa thẳng lên trên đầu.',
      'Giữ khuỷu tay hướng ra trước.',
      'Hạ tạ ra sau đầu đến khi tay sau căng.',
      'Duỗi tay lên, không khóa mạnh khuỷu.',
    ],
    cautions: ['Siết bụng để lưng không ưỡn.', 'Kiểm tra khớp ốc của tạ tháo rời trước khi đưa qua đầu.'],
    videoUrl: yt('a9oPnZReIRE'),
  },
  // ───────── Bụng ─────────
  {
    id: 'plank', nameVi: 'Plank cẳng tay', nameEn: 'Forearm Plank',
    gender: 'both', goal: 'both', muscle: 'Bụng', secondary: 'Vai, mông', equipment: 'Bodyweight', difficulty: 'Cơ bản',
    steps: [
      'Chống cẳng tay, khuỷu ngay dưới vai.',
      'Duỗi chân, thân thành một đường thẳng.',
      'Siết bụng và mông, thở đều.',
      'Dừng khi không giữ được tư thế.',
    ],
    cautions: ['Hông võng xuống sẽ gây đau lưng dưới.', 'Không nín thở.'],
    videoUrl: yt('ZUZ0mXQFgvE'),
  },
  {
    id: 'cable-crunch', nameVi: 'Gập bụng với cáp', nameEn: 'Kneeling Cable Crunch',
    gender: 'both', goal: 'both', muscle: 'Bụng', secondary: 'Cô lập cơ bụng', equipment: 'Máy tập', difficulty: 'Trung bình',
    steps: [
      'Quỳ trước máy cáp cao, giữ dây hai bên đầu.',
      'Cố định hông, thở ra và cuộn ngực về phía gối.',
      'Siết bụng 1 giây.',
      'Trở lên chậm, bụng vẫn căng.',
    ],
    cautions: ['Cuộn bằng bụng, không kéo bằng tay.', 'Không ngồi mông xuống gót khi gập.'],
    videoUrl: yt('NJQROeaBiVE'),
  },
  {
    id: 'hanging-knee-raise', nameVi: 'Treo xà co gối', nameEn: 'Hanging Knee Raise',
    gender: 'both', goal: 'both', muscle: 'Bụng', secondary: 'Cơ gập hông, cẳng tay', equipment: 'Bodyweight', difficulty: 'Trung bình',
    steps: [
      'Treo người trên xà, bả vai hạ xuống.',
      'Co gối lên cao hơn hông, cuộn nhẹ xương chậu.',
      'Dừng 1 giây.',
      'Hạ chân chậm để không đung đưa.',
    ],
    cautions: ['Không vung chân lấy đà.', 'Mỏi tay thì đổi sang ghế tựa khuỷu tay.'],
    videoUrl: yt('MRcpnl4G3YA'),
  },
  {
    id: 'dead-bug', nameVi: 'Dead bug giữ lưng', nameEn: 'Dead Bug',
    gender: 'both', goal: 'slim', muscle: 'Bụng', secondary: 'Cơ lõi sâu', equipment: 'Bodyweight', difficulty: 'Cơ bản',
    steps: [
      'Nằm ngửa, tay giơ thẳng, gối và hông gập 90 độ.',
      'Ép lưng dưới sát sàn.',
      'Duỗi tay phải và chân trái ra xa, thở ra.',
      'Thu về rồi đổi bên. Số lần tính cho mỗi bên.',
    ],
    cautions: ['Lưng rời sàn thì duỗi chân ngắn lại.', 'Làm chậm, không chạy theo số lần.'],
    videoUrl: yt('bxn9FBrt4-A'),
  },
  // ───────── Cardio ─────────
  {
    id: 'mountain-climber', nameVi: 'Leo núi tại chỗ', nameEn: 'Mountain Climber',
    gender: 'both', goal: 'slim', muscle: 'Cardio', secondary: 'Bụng, vai', equipment: 'Bodyweight', difficulty: 'Cơ bản',
    steps: [
      'Vào tư thế chống đẩy cao, tay dưới vai.',
      'Kéo một gối về phía ngực.',
      'Đổi chân nhanh và đều nhịp.',
      'Giữ hông thấp, thở liên tục.',
    ],
    cautions: ['Không nhún hông lên cao.', 'Đau cổ tay thì chống tay lên ghế.'],
    videoUrl: yt('gW-q50V6Z_0'),
  },
  {
    id: 'burpee', nameVi: 'Burpee', nameEn: 'Burpee',
    gender: 'both', goal: 'slim', muscle: 'Cardio', secondary: 'Toàn thân', equipment: 'Bodyweight', difficulty: 'Nâng cao',
    steps: [
      'Từ tư thế đứng, ngồi xuống chống tay trước chân.',
      'Nhảy hoặc bước hai chân ra sau thành tư thế plank.',
      'Thu chân về sát tay.',
      'Bật nhảy lên, tiếp đất nhẹ bằng nửa trước bàn chân.',
    ],
    cautions: ['Người mới hoặc đau gối nên bước chân thay vì nhảy.', 'Dừng lại nếu chóng mặt hoặc tức ngực.'],
    videoUrl: yt('XuRtKqvt8Ns'),
  },
  {
    id: 'incline-walk', nameVi: 'Đi bộ dốc trên máy', nameEn: 'Incline Treadmill Walk',
    gender: 'both', goal: 'slim', muscle: 'Cardio', secondary: 'Mông, đùi sau, bắp chân', equipment: 'Máy tập', difficulty: 'Cơ bản',
    steps: [
      'Đi phẳng 3 phút để làm nóng.',
      'Tăng độ dốc lên 6–12%, tốc độ 4–5 km/h.',
      'Giữ thân thẳng, tay vung tự nhiên.',
      'Giảm dốc dần trong 2–3 phút cuối.',
    ],
    cautions: ['Không bám tay vịn suốt buổi.', 'Luôn kẹp dây an toàn vào áo.'],
    videoUrl: yt('NAsObfFJXvE'),
  },
  {
    id: 'rowing-machine', nameVi: 'Chèo máy cardio', nameEn: 'Rowing Machine',
    gender: 'both', goal: 'slim', muscle: 'Cardio', secondary: 'Lưng, chân, tay', equipment: 'Máy tập', difficulty: 'Trung bình',
    steps: [
      'Cài chân chắc, tay duỗi, ống chân thẳng đứng.',
      'Đạp chân trước, sau đó ngả thân, cuối cùng kéo tay về bụng.',
      'Trở về theo thứ tự ngược lại: tay, thân, chân.',
      'Giữ nhịp 22–28 lần mỗi phút.',
    ],
    cautions: ['Không kéo tay trước khi đạp chân.', 'Giữ lưng thẳng trong cả nhịp chèo.'],
    videoUrl: yt('baZMmjWvFU0'),
  },
]

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(EXERCISES.map((e) => [e.id, e]))

export const MUSCLES = ['Ngực', 'Lưng', 'Chân', 'Mông', 'Vai', 'Tay', 'Bụng', 'Cardio'] as const
export const EQUIPMENT = ['Tạ đơn', 'Tạ đòn', 'Máy tập', 'Bodyweight'] as const
