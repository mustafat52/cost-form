const { createClient } = require('@supabase/supabase-js');

function authorized(req) {
  const code = process.env.ACCESS_CODE;
  return Boolean(code) && req.headers['x-access-code'] === code;
}

function client() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}

module.exports = { authorized, client };
