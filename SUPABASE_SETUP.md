# Supabase Setup Guide

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `elevator-parts-search`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to you
5. Click "Create new project"
6. Wait for the project to be created (2-3 minutes)

## Step 2: Get Your Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://abcdefghijklmnop.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 3: Create Environment File

Create a file called `.env.local` in your project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace the values with your actual credentials.

## Step 4: Set Up Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the entire contents of `database-setup.sql`
4. Click "Run" to execute the SQL

This will create:
- `elevator_parts` table
- Indexes for better performance
- Views for analytics
- Scheduled cleanup job

## Step 5: Test the Connection

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Go to your app and try searching for something like "elevator motor"
3. Check the browser console for any errors
4. Check Supabase dashboard → **Table Editor** → `elevator_parts` to see if data is being saved

## Troubleshooting

### "Invalid API key" error
- Make sure you copied the **anon public** key, not the service role key
- Check that your `.env.local` file is in the project root
- Restart your dev server after creating the `.env.local` file

### "Table doesn't exist" error
- Make sure you ran the `database-setup.sql` script
- Check that the table was created in Supabase dashboard → **Table Editor**

### "Connection failed" error
- Check your internet connection
- Verify your Supabase project URL is correct
- Make sure your project is not paused (free tier projects pause after inactivity)

## Next Steps

Once Supabase is working:
1. Your app will automatically save search results to the database
2. You can view data in Supabase dashboard → **Table Editor**
3. You can run analytics queries in **SQL Editor**
4. Set up automatic backups in **Settings** → **Database**

## Security Notes

- The `anon` key is safe to use in the browser
- Never commit your `.env.local` file to git
- The database has Row Level Security enabled but allows all operations for this demo
- Consider adding authentication later for production use 