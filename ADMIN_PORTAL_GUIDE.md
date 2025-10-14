# Admin Portal Guide
## Fayette Bible Church Website

---

## 🔐 Accessing the Admin Portal

### Login URL

**Local Development:**
```
http://localhost:5173/admin/login
```

**Production:**
```
https://your-site-url.com/admin/login
```

⚠️ **Important:** 
- There is **no button or link** to the admin portal on the public website (by design, for security)
- You must **type the URL directly** or bookmark it
- **Bookmark this page** for easy access!

### First Time Setup

1. **Create an Admin User in Supabase:**
   - Go to https://supabase.com/dashboard/project/drqgspfhpdimzegrkhmo
   - Navigate to **Authentication** → **Users**
   - Click **Add User**
   - Enter email and password
   - Click **Create User**

2. **Login to Admin Portal:**
   - Visit `/admin/login`
   - Enter your email and password
   - Click **Sign In**

---

## 📊 Admin Dashboard

After logging in, you'll see the main dashboard with four main sections:

### 1. **Sermon Series** 
Manage sermon series and individual sermons

### 2. **Events**
Create and update church events

### 3. **Church Info**
Update schedules and contact information

### 4. **Content Pages**
Edit About, Ministries, and other pages

---

## 🎥 Managing Sermons

### Creating a New Sermon Series

1. Click **Sermon Series** from the dashboard
2. Click **New Series** button
3. Fill in the form:
   - **Series Name**: e.g., "YHWH", "The Life of the Church"
   - **Description**: Brief description of the series
   - **Speaker**: Pastor name (defaults to Pastor Steven Brondyke)
   - **Start Date**: When the series begins
   - **End Date**: (Optional) When the series ends
   - **Series Image**: Upload a 1200x675px image (16:9 ratio recommended)
   - **Active**: Check to make visible on website
4. Click **Create Series**

### Adding Sermons to a Series

1. From Sermon Management, click **Manage Sermons** on a series
2. Click **Add Sermon**
3. Fill in the form:
   - **Sermon Title**: e.g., "YHWH #1"
   - **Speaker**: Pastor name
   - **Sermon Date**: Date the sermon was preached
   - **Series Order**: Number in the series (auto-fills with next number)
   - **Description**: (Optional) Brief description
   - **YouTube Video URL**: Full YouTube URL (e.g., https://www.youtube.com/watch?v=...)
4. Click **Create Sermon**

### Editing Sermons

- Click **Edit** on any sermon or series
- Make your changes
- Click **Update**

### Deleting Sermons

- Click **Delete** on any sermon or series
- Confirm the deletion
- **Note**: Deleting a series will also delete all sermons in that series

---

## 📅 Managing Events

The Events page has:
- **Sunday Morning Service** - Automatically updates to the next Sunday
- **3 Customizable Events** - Update these weekly

### To Update Events:

1. Open `src/pages/Events.tsx` in your code editor
2. Find the section marked:
   ```javascript
   // CUSTOMIZABLE EVENTS SECTION
   // Update these three events as needed each week
   ```
3. Update the following fields for each event:
   - `title`: Event name
   - `description`: Event details
   - `date`: Event date (YYYY-MM-DD format)
   - `time`: Event time
   - `location`: Where it takes place
   - `category`: 'church', 'school', or 'community'
4. Save the file
5. Push to GitHub

---

## ⚙️ Church Settings

### Updating Contact Information

**Files to edit:**
- `src/pages/Contact.tsx` - Main contact page
- `src/components/Footer.tsx` - Footer contact info

**What to update:**
- Address
- Phone number
- Email
- Office hours

### Updating Service Schedule

**File to edit:** `src/pages/Church.tsx`

**Section:** `sundaySchedule` array

**What to update:**
- Service times
- Current sermon series/topics
- Bible study topics

---

## 📝 Content Management

### Editable Pages

| Page | File | What You Can Edit |
|------|------|-------------------|
| Home | `src/pages/Home.tsx` | Hero text, featured content |
| About | `src/pages/About.tsx` | History, mission, beliefs, leadership |
| Church Ministry | `src/pages/Church.tsx` | Sunday schedule, service info |
| School Ministry | `src/pages/SchoolMinistry.tsx` | Grace Christian Academy info |
| Youth & Children | `src/pages/YouthChildren.tsx` | Programs, schedules, topics |
| Contact | `src/pages/Contact.tsx` | Contact info, hours |

### How to Edit Content

1. Open the file in your code editor
2. Find the section you want to edit (look for comments)
3. Update the text, dates, or other content
4. Save the file
5. Commit and push to GitHub
6. Changes will deploy automatically

---

## 🖼️ Image Upload

### Sermon Series Images

Images are automatically uploaded to Supabase Storage when you create/edit a sermon series.

**Recommended Size:** 1200x675px (16:9 aspect ratio)

**Supported Formats:** JPG, PNG, WebP

### Setting Up Supabase Storage

1. Go to Supabase Dashboard → **Storage**
2. Create a bucket named `sermon-series-images`
3. Set it to **Public**
4. Images will automatically upload when you use the admin portal

---

## 🚀 Deployment

### Automatic Deployment

Every time you push to GitHub, Vercel automatically:
1. Builds your site
2. Runs tests
3. Deploys to production

### Manual Deployment

If you need to manually deploy:
```bash
vercel --prod
```

---

## 🔒 Security

### Admin Access

- Only users created in Supabase Authentication can access the admin portal
- All admin routes are protected with authentication
- Sessions expire after 7 days

### Adding New Admins

1. Go to Supabase Dashboard
2. Navigate to Authentication → Users
3. Click Add User
4. Enter their email and password
5. They can now login at `/admin/login`

### Removing Admin Access

1. Go to Supabase Dashboard
2. Navigate to Authentication → Users
3. Find the user
4. Click Delete

---

## 🆘 Troubleshooting

### Can't Login

- **Check your email and password**
- **Verify user exists in Supabase**
- **Clear browser cache and cookies**
- **Try incognito/private browsing**

### Images Not Uploading

- **Check Supabase Storage bucket exists**
- **Verify bucket is set to Public**
- **Check file size (max 50MB)**
- **Try a different image format**

### Changes Not Showing on Live Site

- **Wait 2-3 minutes for deployment**
- **Check Vercel dashboard for build status**
- **Clear browser cache**
- **Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)**

### Sermons Not Appearing

- **Check series is marked as Active**
- **Verify sermon has a date**
- **Check series_id is correct**
- **Look for errors in browser console**

---

## 📞 Support

For technical issues or questions:
- **Email**: support@yourchurch.org
- **Documentation**: This file
- **Supabase Docs**: https://supabase.com/docs

---

## 🎯 Quick Reference

### Admin URLs

- **Login**: `/admin/login`
- **Dashboard**: `/admin/dashboard`
- **Sermons**: `/admin/sermons`
- **Events**: `/admin/events`
- **Settings**: `/admin/settings`
- **Content**: `/admin/content`

### Important Files

- **Events**: `src/pages/Events.tsx`
- **Contact Info**: `src/pages/Contact.tsx`
- **Church Schedule**: `src/pages/Church.tsx`
- **About Page**: `src/pages/About.tsx`

### Database Tables

- **sermon_series**: Sermon series information
- **sermons**: Individual sermons
- **Storage**: `sermon-series-images` bucket

---

## 📚 Additional Resources

- **React Documentation**: https://react.dev
- **Supabase Documentation**: https://supabase.com/docs
- **Vercel Documentation**: https://vercel.com/docs
- **YouTube Embed Guide**: https://developers.google.com/youtube/player_parameters

---

**Last Updated**: February 2025
**Version**: 1.0

