import type { Food } from '../types'

/**
 * Ngân hàng món ăn. Số liệu là gam đạm / tinh bột / béo trên 100 g phần ăn được (đã nấu chín nếu là món chín),
 * mang tính tham khảo. Calo được tính từ macro: 4 kcal/g đạm và carb, 9 kcal/g béo.
 */
type Row = [id: string, name: string, protein: number, carb: number, fat: number, role: Food['role'], unit?: [string, number]]

const group = (name: Food['group'], rows: Row[]): Food[] =>
  rows.map(([id, label, protein, carb, fat, role, unit]) => ({
    id, name: label, group: name, protein, carb, fat, role,
    ...(unit ? { unit: { name: unit[0], grams: unit[1] } } : {}),
  }))

export const FOODS: Food[] = [
  ...group('Tinh bột', [
    ['com-gao-lut', 'Cơm gạo lứt', 2.6, 23, 0.9, 'carb'],
    ['com-trang', 'Cơm trắng', 2.7, 28, 0.3, 'carb'],
    ['khoai-lang', 'Khoai lang luộc', 1.6, 20, 0.1, 'carb'],
    ['yen-mach', 'Yến mạch khô', 13, 66, 7, 'carb'],
    ['banh-mi-den', 'Bánh mì nguyên cám', 12, 43, 4, 'carb', ['lát', 35]],
    ['bun-tuoi', 'Bún tươi', 1.7, 25.7, 0.2, 'carb'],
    ['ngo-luoc', 'Ngô luộc', 3.4, 21, 1.5, 'carb'],
    ['mien-dong', 'Miến dong đã nấu', 0.2, 21, 0.1, 'carb'],
  ]),
  ...group('Đạm', [
    ['uc-ga', 'Ức gà luộc hoặc áp chảo', 31, 0, 3.6, 'protein'],
    ['bo-nac', 'Thịt bò nạc xào ít dầu', 26, 0, 8, 'protein'],
    ['heo-nac', 'Thịt heo nạc luộc', 27, 0, 8, 'protein'],
    ['ca-hoi', 'Cá hồi áp chảo', 22, 0, 13, 'protein'],
    ['ca-ro-phi', 'Cá rô phi hấp gừng', 26, 0, 2.7, 'protein'],
    ['ca-thu', 'Cá thu kho nhạt', 24, 1, 10, 'protein'],
    ['tom', 'Tôm luộc', 24, 0.2, 0.3, 'protein'],
    ['dau-phu', 'Đậu phụ hấp', 10.9, 0.7, 5.4, 'protein'],
    ['trung-luoc', 'Trứng luộc', 12.6, 1.1, 10.6, 'fixed', ['quả', 50]],
    ['long-trang', 'Lòng trắng trứng', 10.9, 0.7, 0.2, 'protein', ['quả', 33]],
    ['whey', 'Whey protein', 80, 8, 6, 'protein', ['muỗng', 30]],
  ]),
  ...group('Rau củ', [
    ['bong-cai', 'Bông cải xanh luộc', 2.4, 7.2, 0.4, 'fixed'],
    ['rau-muong', 'Rau muống luộc', 2.6, 3.1, 0.2, 'fixed'],
    ['cai-thia', 'Cải thìa luộc', 1.5, 2.2, 0.2, 'fixed'],
    ['dau-que', 'Đậu que luộc', 1.9, 7.9, 0.3, 'fixed'],
    ['ca-rot', 'Cà rốt luộc', 0.8, 8.2, 0.2, 'fixed'],
    ['salad', 'Salad dưa leo cà chua', 0.8, 3.8, 0.2, 'fixed'],
    ['canh-bi', 'Canh bí đao', 0.5, 2, 0.2, 'fixed'],
    ['canh-chua', 'Canh chua rau nấu nhạt', 1, 4, 0.5, 'fixed'],
  ]),
  ...group('Trái cây', [
    ['chuoi', 'Chuối', 1.1, 23, 0.3, 'fixed', ['quả', 100]],
    ['tao', 'Táo', 0.3, 14, 0.2, 'fixed', ['quả', 150]],
    ['du-du', 'Đu đủ chín', 0.5, 11, 0.3, 'fixed'],
    ['thanh-long', 'Thanh long', 1.1, 13, 0.4, 'fixed'],
    ['cam', 'Cam', 0.9, 12, 0.1, 'fixed', ['quả', 150]],
  ]),
  ...group('Sữa', [
    ['sua-chua-hy-lap', 'Sữa chua Hy Lạp không đường', 9, 4, 2.5, 'fixed', ['hũ', 100]],
    ['sua-tuoi', 'Sữa tươi không đường', 3.3, 4.8, 3.3, 'fixed', ['hộp 180 ml', 185]],
    ['sua-dau-nanh', 'Sữa đậu nành ít đường', 3.3, 4, 1.8, 'fixed', ['ly 250 ml', 255]],
  ]),
  ...group('Béo tốt', [
    ['bo-trai', 'Bơ', 2, 8.5, 14.7, 'fat'],
    ['hanh-nhan', 'Hạnh nhân', 21, 22, 50, 'fat'],
    ['lac-rang', 'Lạc rang', 24, 21, 49, 'fat'],
    ['dau-oliu', 'Dầu ô liu', 0, 0, 100, 'fat'],
  ]),
  ...group('Món Việt', [
    ['pho-ga', 'Phở gà bỏ da, ít bánh', 5.5, 11, 1.2, 'fixed', ['tô', 450]],
    ['pho-bo', 'Phở bò nạc', 5.5, 12, 2.2, 'fixed', ['tô', 500]],
    ['bun-bo-hue', 'Bún bò Huế', 4.7, 10.5, 3, 'fixed', ['tô', 550]],
    ['bun-cha', 'Bún chả', 5.5, 13, 4.5, 'fixed', ['phần', 450]],
    ['com-tam', 'Cơm tấm sườn', 6, 19, 4.5, 'fixed', ['phần', 450]],
    ['banh-mi-thit', 'Bánh mì thịt', 10, 28, 10, 'fixed', ['ổ', 200]],
    ['goi-cuon', 'Gỏi cuốn tôm thịt', 7, 15, 2, 'fixed', ['cuốn', 70]],
    ['chao-ga', 'Cháo gà', 3.5, 8, 1.2, 'fixed', ['tô', 400]],
    ['tra-sua', 'Trà sữa trân châu', 0.6, 13, 1.8, 'fixed', ['ly', 500]],
    ['ca-phe-sua', 'Cà phê sữa đá', 1.5, 13, 2, 'fixed', ['ly', 200]],
  ]),
]

export const FOOD_BY_ID: Record<string, Food> = Object.fromEntries(FOODS.map((f) => [f.id, f]))
