import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
if (!supabaseUrl || !supabaseKey) {
    throw new Error("Hiányzó Supabase környezeti változók a .env fájlból!");
}
export const supabase = createClient(supabaseUrl, supabaseKey);
//# sourceMappingURL=supabaseClient.js.map