# Nâng cấp lên Supabase

Giao diện chỉ gọi `repository` trong `src/services/index.ts`, nên chỉ cần thêm một lớp mới.

1. Tạo bảng, mỗi dòng là một mục dữ liệu của một người dùng:

```sql
create table app_data (
  user_id uuid references auth.users on delete cascade default auth.uid(),
  key text not null,
  value jsonb not null,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);
alter table app_data enable row level security;
create policy "chi chu so huu" on app_data for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

2. Chạy `npm i @supabase/supabase-js`, rồi tạo `src/services/supabaseRepository.ts`:

```ts
import type { SupabaseClient } from '@supabase/supabase-js'
import type { AppState } from '../types'
import type { DataRepository } from './repository'

export class SupabaseRepository implements DataRepository {
  constructor(private db: SupabaseClient) {}
  async load() {
    const { data, error } = await this.db.from('app_data').select('key, value')
    if (error) throw error
    return Object.fromEntries(data.map((r) => [r.key, r.value])) as Partial<AppState>
  }
  async save<K extends keyof AppState>(key: K, value: AppState[K]) {
    const { error } = await this.db.from('app_data').upsert({ key, value, updated_at: new Date().toISOString() })
    if (error) throw error
  }
  async clear() {
    const { error } = await this.db.from('app_data').delete().neq('key', '')
    if (error) throw error
  }
}
```

3. Đổi dòng export trong `src/services/index.ts`. Cần thêm màn hình đăng nhập trước khi `AppProvider` gọi `load()`, và xử lý lỗi mạng ở đó.

Khi dữ liệu lớn dần, tách `sessions`, `foodLog` và `weights` thành bảng riêng. Chỉ lớp repository phải thay đổi.
