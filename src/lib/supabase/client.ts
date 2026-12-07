import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

/** 每次載入頁面只建立一個瀏覽器端 client。Session 存在 cookie（由 @supabase/ssr 管理），伺服器端的 route handler 才讀得到；token 由瀏覽器端自行更新。 */
export function getSupabase(): SupabaseClient {
  if (!client) {
    client = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return client;
}
