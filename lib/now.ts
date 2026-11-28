import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function getNowStatus() {
  "use cache";
  cacheLife("minutes");
  cacheTag("now");

  const { data, error } = await supabase.from("now_status").select("*").single();
  if (error) throw new Error(error.message);
  return data;
}