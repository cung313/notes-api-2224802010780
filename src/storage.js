const { createClient } = require('@supabase/supabase-js');

const BUCKET = process.env.SUPABASE_BUCKET || 'attachments'; // <-- thay đúng tên bucket từ lệnh git show trên (ví dụ 'notes' hoặc 'attachments')
let client;

function bucket() {
  if (!client) {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error(
        `Thieu cau hinh Supabase: URL=${Boolean(supabaseUrl)}, KEY=${Boolean(supabaseKey)}`
      );
    }

    client = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
      },
    });
  }
  return client.storage.from(BUCKET);
}

module.exports = { bucket };