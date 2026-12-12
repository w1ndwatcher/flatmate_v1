---
name: database
description: Use when changing tables, queries, login, photo storage or chat data.
---
- Use Supabase (PostgreSQL).
- Make every schema change through a migration file.
- Turn on Row Level Security for every table and write its policies.
- Only the two matched users can read their chat.
- Never put the service role key or other secrets in the app.