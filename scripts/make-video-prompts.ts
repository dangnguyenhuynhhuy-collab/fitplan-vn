/** Xuất docs/PROMPT-VIDEO-GEMINI.md. Chạy: npm run prompts */
import { writeFileSync } from 'node:fs'
import { EXERCISES, MUSCLES } from '../src/data/exercises.ts'
import { VIDEO_SCENES } from '../src/data/videoPrompts.ts'

const MALE = 'a fit Vietnamese man in his late twenties, short black hair, plain black t-shirt, dark grey training shorts, white training shoes'
const FEMALE = 'a fit Vietnamese woman in her late twenties, black hair in a high ponytail, plain black sports t-shirt, full length dark grey leggings, white training shoes'

const prompt = (id: string, female: boolean) => {
  const v = VIDEO_SCENES[id]!
  const ex = EXERCISES.find((e) => e.id === id)!
  return [
    `Realistic fitness instruction video, 8 seconds, 16:9, one continuous shot, normal speed.`,
    `Subject: ${female ? FEMALE : MALE}.`,
    `Exercise: ${ex.nameEn}. Starting position: ${v.setup}.`,
    `Action: performs two slow, identical repetitions. In each repetition the person ${v.motion}.`,
    `Technique that must stay correct: ${v.form}.`,
    `Camera: ${v.camera}, no cuts, no zoom.`,
    `Location: modern gym, black rubber floor, dark grey walls, soft even lighting, a few green accent lights, uncluttered background, nobody else in frame.`,
    `Anatomy and equipment stay consistent: two arms, two legs, hands firmly gripping, equipment does not bend, float or change shape.`,
    `Audio: quiet gym ambience only. No text, no subtitles, no logo, no music, no speech.`,
  ].join(' ')
}

const lines = [
  '# Câu lệnh tạo video hướng dẫn bằng Gemini',
  '',
  `${EXERCISES.length} câu lệnh, mỗi bài một câu, khớp với \`src/data/exercises.ts\`. Câu lệnh viết bằng tiếng Anh vì các mô hình video thường bám mô tả chuyển động tốt hơn.`,
  '',
  '## Cách làm',
  '',
  '1. Trong Gemini, chọn tạo video rồi dán nguyên một câu lệnh. Mỗi lần chỉ một bài.',
  '2. Nếu có ảnh máy tập ở phòng gym của bạn, đính kèm ảnh và thêm vào cuối câu: `Use the machine in the attached photo.`',
  '3. Xem lại video theo dòng **Cần soi** của bài đó. Sai kỹ thuật thì tạo lại, đừng đưa vào app.',
  '4. Đặt tên file đúng như ghi ở mỗi bài, ví dụ `hip-thrust.mp4`, rồi gửi lên đây.',
  '',
  'Nên làm thử 2–3 bài đơn giản trước (plank, squat ôm tạ, cuốn búa). Các bài có máy cáp, hít xà và burpee là nhóm AI dễ làm sai nhất, nên với nhóm này tự quay bằng điện thoại ở phòng gym sẽ nhanh và chính xác hơn.',
  '',
]
for (const m of MUSCLES) {
  lines.push(`## ${m}`, '')
  for (const e of EXERCISES.filter((x) => x.muscle === m)) {
    const female = e.gender === 'female' || e.muscle === 'Mông'
    lines.push(`### ${e.nameVi} (${e.nameEn})`, '', `Tên file: \`${e.id}.mp4\``, '', `Cần soi: ${VIDEO_SCENES[e.id]!.check}.`, '', '```text', prompt(e.id, female), '```', '')
  }
}
writeFileSync(new URL('../docs/PROMPT-VIDEO-GEMINI.md', import.meta.url), lines.join('\n'))
console.log(`Đã ghi ${EXERCISES.length} câu lệnh.`)
