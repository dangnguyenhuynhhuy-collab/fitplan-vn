import type { Gender } from '../types'

/**
 * Video 3D hướng dẫn, mỗi giới tính một bản riêng.
 *  - Nam: public/videos/nam/<id bài>.mp4
 *  - Nữ:  public/videos/nu/<id bài>.mp4
 * Ảnh bìa là file .jpg cùng tên. Thêm video mới: chép hai file vào thư mục rồi thêm id vào danh sách.
 */
export const VIDEO_DIR: Record<Gender, string> = { male: 'nam', female: 'nu' }

export const GUIDE_VIDEOS: Record<Gender, ReadonlySet<string>> = {
  male: new Set([
    'bench-press', 'incline-db-press', 'pec-deck', 'push-up', 'lat-pulldown', 'pull-up', 'barbell-row',
    'cable-row', 'one-arm-row', 'deadlift', 'squat', 'goblet-squat', 'leg-press', 'leg-extension', 'leg-curl',
    'walking-lunge', 'calf-raise', 'hip-thrust', 'rdl', 'bulgarian', 'overhead-press', 'db-shoulder-press',
    'lateral-raise', 'face-pull', 'barbell-curl', 'hammer-curl', 'triceps-pushdown', 'overhead-triceps', 'plank',
    'cable-crunch', 'hanging-knee-raise', 'mountain-climber', 'burpee', 'incline-walk', 'rowing-machine',
    'glute-bridge', 'cable-kickback', 'hip-abduction', 'dead-bug',
  ]),
  female: new Set([
    'incline-db-press', 'lateral-raise', 'triceps-pushdown', 'face-pull', 'squat', 'leg-press', 'leg-curl',
    'calf-raise', 'hanging-knee-raise', 'cable-row', 'db-shoulder-press', 'lat-pulldown', 'hammer-curl',
    'overhead-triceps', 'rdl', 'bulgarian', 'leg-extension', 'cable-crunch', 'mountain-climber', 'goblet-squat',
    'walking-lunge', 'burpee', 'push-up', 'one-arm-row', 'incline-walk', 'plank', 'hip-thrust', 'cable-kickback',
    'hip-abduction', 'glute-bridge', 'dead-bug', 'bench-press', 'pec-deck', 'pull-up', 'barbell-row', 'deadlift',
    'overhead-press', 'barbell-curl', 'rowing-machine',
  ]),
}
