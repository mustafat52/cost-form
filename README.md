# Product Costing Form

A shared online form where the client records how each of the 27 products is costed
(**Product details** tab) and, separately, the production stage names
(**Production stages** tab). Everything saves to a Supabase database as people type.

- `public/index.html` – the whole form (no build step)
- `api/load.js`, `api/save.js` – tiny Vercel functions; the only code that touches the database
- `supabase/schema.sql` – the three tables

Two people can work at the same time: details and stages live in separate tables, so they
never overwrite each other. Access is protected by one shared **access code**.

## Deploy in about 10 minutes

### 1. Supabase (database)
1. supabase.com → **New project** (any name; wait for it to finish).
2. **SQL Editor → New query**, paste all of `supabase/schema.sql`, click **Run**.
3. **Project Settings → API**. Copy two values:
   - **Project URL**
   - **service_role** key (the secret one, not `anon`)

### 2. Vercel (website)
Vercel cannot import a zip directly, so use one of these:

**Option A – command line (fastest)**
```
unzip costing-form.zip && cd costing-form
npm i -g vercel
vercel            # accept the defaults; framework = "Other"
```
Then add the three variables (below) in the Vercel dashboard and run `vercel --prod`.

**Option B – GitHub**
Push the folder to a new GitHub repo → Vercel → **Add New → Project** → import it
→ framework **Other**, no build command, leave output directory empty.

**Environment variables** (Project → Settings → Environment Variables, then redeploy):

| Name | Value |
|---|---|
| `SUPABASE_URL` | the Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | the service_role key |
| `ACCESS_CODE` | any code you choose; give it to the two people |

Never put the service_role key in `index.html`. It only lives in Vercel.

### 3. Use it
Open the Vercel URL → enter the access code and your name → the **Start here** tab explains
everything. Person 1 fills **Product details**; person 2 fills **Production stages**.

## Getting the data out
- In the app: **Backup** tab → **Download backup** (one JSON with answers, products and stages).
- In Supabase: **Table Editor** → `costing_products`, `production_stages`, `costing_answers`
  (each row is one product; `data` is the JSON; `updated_by` and `updated_at` show who and when).

## Notes
- Last write wins per product. If the same product is edited by two people at once, the later
  save replaces the earlier one. The **Refresh** button (top right) reloads from the database.
- To change the access code: edit `ACCESS_CODE` in Vercel and redeploy.
- Each save overwrites that product's row. Take a **Backup** download now and then.
