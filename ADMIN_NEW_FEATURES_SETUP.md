# New Admin Features - Setup Guide
## Events Management & Church Settings

---

## 🎉 What's New

You now have **fully functional editors** for:
1. ✅ **Events Management** - Add/edit/delete events with a database-backed interface
2. ✅ **Church Settings** - Update contact info, schedules, and general information

---

## ⚡ Quick Setup (5 Minutes)

### Step 1: Run the Database Setup

1. Go to [Supabase SQL Editor](https://supabase.com/dashboard/project/drqgspfhpdimzegrkhmo/sql)
2. Click **New Query**
3. Open `setup-events-and-settings.sql` in your code editor
4. Copy ALL the SQL code
5. Paste into Supabase SQL Editor
6. Click **Run**
7. ✅ You should see "Events and Settings tables created successfully!"

### Step 2: Test Locally

```bash
npm run dev
```

Navigate to:
- `http://localhost:5173/admin/login`
- Login with your credentials
- Test the new features:
  - Click **Events** → Try creating an event
  - Click **Church Info** → Try updating settings

### Step 3: Test on Public Site

1. Go to `http://localhost:5173/events`
2. ✅ Events should load from database
3. Any events you create in admin will appear here!

---

## 📋 New Features Explained

### 1. Events Management (`/admin/events`)

**What You Can Do:**
- ✅ **Create Events** - Full form with all fields
- ✅ **Edit Events** - Update any event details
- ✅ **Delete Events** - Remove old events
- ✅ **Activate/Deactivate** - Control visibility
- ✅ **Upload Images** - Event-specific images
- ✅ **Set Categories** - Church, School, Community, Special
- ✅ **Registration Links** - Optional registration URLs

**Fields Available:**
- Title
- Description
- Date
- Time  
- Location
- Category
- Image
- Registration Required (checkbox)
- Registration URL
- Active Status

**How to Use:**
1. Click "Events" from dashboard
2. Click "New Event"
3. Fill in the form
4. Upload image (optional)
5. Click "Create Event"
6. Event appears on public Events page immediately!

---

### 2. Church Settings (`/admin/settings`)

**What You Can Do:**
- ✅ **Update Contact Info** - Address, phone, email
- ✅ **Update Schedule** - Service times
- ✅ **Update General Info** - Church name

**Categories:**
1. **General Information**
   - Church Name

2. **Contact Information**
   - Address
   - Phone Number
   - Email Address
   - Office Hours

3. **Service Schedule**
   - Sunday School Time
   - Sunday Service Time

**How to Use:**
1. Click "Church Info" from dashboard
2. Edit any field
3. Click "Save All Settings"
4. Changes appear on website immediately!

**Where Settings Appear:**
- Contact page
- Footer
- Church Ministry page
- Throughout the site

---

## 🔄 How Public Events Page Works

The `/events` page now:
1. **Fetches from database** first
2. **Falls back** to hardcoded events if database fails
3. **Shows up to 4 events** (sorted by date)
4. **Only shows active events**

This means:
- Events you create in admin appear automatically
- Old hardcoded events are backup only
- You control everything from admin portal!

---

## 📝 Database Tables Created

### `events` Table
```sql
- id (UUID)
- title (TEXT)
- description (TEXT)
- date (DATE)
- time (TEXT)
- location (TEXT)
- category (TEXT)
- image_url (TEXT)
- registration_required (BOOLEAN)
- registration_url (TEXT)
- is_active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### `church_settings` Table
```sql
- id (UUID)
- setting_key (TEXT)
- setting_value (TEXT)
- setting_type (TEXT)
- category (TEXT)
- label (TEXT)
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

---

## 🎯 What Changed

### New Files Created (3)
```
src/pages/admin/EventForm.tsx          - Event create/edit form
setup-events-and-settings.sql          - Database setup
ADMIN_NEW_FEATURES_SETUP.md            - This file
```

### Modified Files (3)
```
src/pages/admin/EventsManagement.tsx   - Now fully functional
src/pages/admin/Settings.tsx           - Now fully functional
src/pages/Events.tsx                   - Now pulls from database
src/App.tsx                            - Added new routes
```

---

## ✅ Testing Checklist

Before pushing to production:

### Events Management
- [ ] Can create new event
- [ ] Can edit existing event
- [ ] Can delete event
- [ ] Can upload event image
- [ ] Can activate/deactivate event
- [ ] Event appears on public Events page
- [ ] Event details are correct

### Church Settings
- [ ] Can edit church name
- [ ] Can edit address
- [ ] Can edit phone
- [ ] Can edit email
- [ ] Can edit service times
- [ ] Changes save successfully
- [ ] Changes appear on website

### Public Events Page
- [ ] Events load from database
- [ ] Only active events show
- [ ] Events sorted by date
- [ ] Images display correctly
- [ ] Event details are correct

---

## 🚀 Deployment

Once tested locally:

```bash
git add .
git commit -m "Add events and settings management"
git push origin main
```

Vercel will automatically:
1. Run the build
2. Deploy to production
3. New features go live!

**Important:** Run the SQL setup in your **production** Supabase before deploying!

---

## 🆘 Troubleshooting

### "Table events does not exist"
**Solution:** Run `setup-events-and-settings.sql` in Supabase

### "No events showing on public page"
**Check:**
- Events exist in database
- Events are marked as "Active"
- Events have valid dates
- Database connection is working

### "Settings not saving"
**Check:**
- You're logged in as admin
- No JavaScript errors in console
- Database connection is working
- Settings table exists

### "Images not uploading"
**Check:**
- Storage bucket exists (sermon-series-images)
- Bucket is public
- You're authenticated
- File size is reasonable

---

## 💡 Pro Tips

### Events Management
- **Tip 1**: Create events in advance and mark inactive
- **Tip 2**: Use consistent image sizes (1200x675px)
- **Tip 3**: Set registration URLs for special events
- **Tip 4**: Use categories to organize events

### Settings Management
- **Tip 1**: Update settings during office hours
- **Tip 2**: Double-check phone/email before saving
- **Tip 3**: Use consistent formatting for times
- **Tip 4**: Test changes on live site after saving

---

## 🎊 You're Ready!

Your admin portal now has:
- ✅ Full sermon management
- ✅ Full events management
- ✅ Church settings editor
- ✅ Image upload for sermons and events
- ✅ All managed without touching code!

**Non-technical staff can now manage:**
- Sermons ✅
- Events ✅
- Contact info ✅
- Service times ✅

Only page content editing still requires code changes, which is normal for most CMS systems.

---

**Need Help?** Refer to the main admin guides or check the inline help in each admin page.

**Ready to Deploy?** Follow `DEPLOYMENT_CHECKLIST.md` for pre-flight checks!

