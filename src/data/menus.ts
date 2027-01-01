import type { Goal, Meal } from '../types'

export const MEALS: { id: Meal; label: string }[] = [
  { id: 'breakfast', label: 'Bữa sáng' },
  { id: 'lunch', label: 'Bữa trưa' },
  { id: 'snack', label: 'Bữa phụ' },
  { id: 'dinner', label: 'Bữa tối' },
]

export interface MenuTemplate {
  id: string
  name: string
  /** [bữa, mã món trong foods.ts, gam gốc]. App tự tăng giảm khẩu phần theo calo mục tiêu. */
  items: [Meal, string, number][]
}

export const MENUS: Record<Goal, MenuTemplate[]> = {
  bulk: [
    {
      id: 'bulk-1',
      name: 'Cơm gà, bò xào',
      items: [
        ['breakfast', 'yen-mach', 70], ['breakfast', 'sua-tuoi', 185], ['breakfast', 'trung-luoc', 100], ['breakfast', 'chuoi', 100],
        ['lunch', 'com-trang', 300], ['lunch', 'uc-ga', 150], ['lunch', 'rau-muong', 150], ['lunch', 'dau-oliu', 8],
        ['snack', 'khoai-lang', 200], ['snack', 'lac-rang', 20],
        ['dinner', 'com-gao-lut', 250], ['dinner', 'bo-nac', 130], ['dinner', 'bong-cai', 150],
      ],
    },
    {
      id: 'bulk-2',
      name: 'Phở gà, cá thu kho',
      items: [
        ['breakfast', 'pho-ga', 450], ['breakfast', 'trung-luoc', 50],
        ['lunch', 'com-trang', 320], ['lunch', 'ca-thu', 140], ['lunch', 'canh-chua', 250], ['lunch', 'dau-que', 100],
        ['snack', 'banh-mi-den', 70], ['snack', 'bo-trai', 70], ['snack', 'whey', 30],
        ['dinner', 'bun-tuoi', 250], ['dinner', 'heo-nac', 130], ['dinner', 'salad', 150],
      ],
    },
    {
      id: 'bulk-3',
      name: 'Bánh mì trứng, cá hồi',
      items: [
        ['breakfast', 'banh-mi-den', 105], ['breakfast', 'trung-luoc', 100], ['breakfast', 'sua-tuoi', 185],
        ['lunch', 'com-gao-lut', 320], ['lunch', 'bo-nac', 140], ['lunch', 'cai-thia', 150], ['lunch', 'canh-bi', 200],
        ['snack', 'sua-chua-hy-lap', 100], ['snack', 'chuoi', 100], ['snack', 'hanh-nhan', 20],
        ['dinner', 'com-trang', 280], ['dinner', 'ca-hoi', 120], ['dinner', 'dau-que', 150],
      ],
    },
  ],
  slim: [
    {
      id: 'slim-1',
      name: 'Khoai lang trứng, gà gạo lứt',
      items: [
        ['breakfast', 'khoai-lang', 150], ['breakfast', 'trung-luoc', 100], ['breakfast', 'salad', 100],
        ['lunch', 'com-gao-lut', 180], ['lunch', 'uc-ga', 140], ['lunch', 'rau-muong', 200], ['lunch', 'dau-oliu', 6],
        ['snack', 'sua-chua-hy-lap', 100], ['snack', 'thanh-long', 150],
        ['dinner', 'khoai-lang', 120], ['dinner', 'ca-ro-phi', 150], ['dinner', 'bong-cai', 200], ['dinner', 'lac-rang', 12],
      ],
    },
    {
      id: 'slim-2',
      name: 'Phở gà bỏ da, tôm luộc',
      items: [
        ['breakfast', 'pho-ga', 450],
        ['lunch', 'com-gao-lut', 170], ['lunch', 'tom', 150], ['lunch', 'canh-bi', 250], ['lunch', 'dau-que', 150], ['lunch', 'dau-oliu', 8],
        ['snack', 'tao', 150], ['snack', 'hanh-nhan', 15],
        ['dinner', 'bun-tuoi', 130], ['dinner', 'bo-nac', 110], ['dinner', 'salad', 200],
      ],
    },
    {
      id: 'slim-3',
      name: 'Yến mạch sữa chua, đậu phụ',
      items: [
        ['breakfast', 'yen-mach', 40], ['breakfast', 'sua-chua-hy-lap', 100], ['breakfast', 'chuoi', 100],
        ['lunch', 'com-gao-lut', 170], ['lunch', 'heo-nac', 110], ['lunch', 'cai-thia', 200], ['lunch', 'canh-chua', 200],
        ['snack', 'trung-luoc', 50], ['snack', 'du-du', 150],
        ['dinner', 'ngo-luoc', 120], ['dinner', 'uc-ga', 110], ['dinner', 'dau-phu', 100], ['dinner', 'bong-cai', 200], ['dinner', 'bo-trai', 40],
      ],
    },
  ],
}
