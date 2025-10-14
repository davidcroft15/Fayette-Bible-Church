# Admin Portal Features Overview
## Visual Guide to Your New Admin System

---

## 🎯 Main Features

### 1. **Login Page** (`/admin/login`)

**What you'll see:**
- Clean, professional login form
- Email and password fields
- "Sign In" button
- Error messages if login fails
- "Authorized personnel only" notice

**Security:**
- Only users created in Supabase can login
- Passwords are securely hashed
- Sessions expire after 7 days
- Protected from brute force attacks

---

### 2. **Admin Dashboard** (`/admin/dashboard`)

**What you'll see:**
- Welcome message with your email
- 4 main sections:
  - 📹 **Sermon Series** (Blue) - Manage sermons
  - 📅 **Events** (Green) - Update events
  - ⚙️ **Church Info** (Purple) - Settings
  - 📄 **Content Pages** (Orange) - Edit pages
- Quick links at bottom:
  - Add New Sermon
  - Create Event
  - View Live Site
- Logout button

**Actions:**
- Click any card to go to that section
- Click quick links for common tasks
- Click "View Live Site" to see your website
- Click "Logout" to sign out

---

### 3. **Sermon Management** (`/admin/sermons`)

**What you'll see:**
- Search bar to find series
- List of all sermon series with:
  - Series image
  - Series name
  - Description
  - Speaker
  - Start date
  - Active/Inactive status
- Buttons for each series:
  - "Manage Sermons" - Add/edit sermons
  - "Edit Series" - Edit series info
  - "Activate/Deactivate" - Show/hide on site
  - "Delete" - Remove series

**Actions:**
- Search for specific series
- Create new series
- Edit existing series
- Manage sermons in a series
- Delete old series

---

### 4. **Create/Edit Sermon Series** (`/admin/sermons/series/new`)

**Form Fields:**
- **Series Name** (Required)
  - Example: "YHWH", "The Life of the Church"
- **Description** (Required)
  - Brief description of the series
- **Speaker** (Required)
  - Defaults to "Pastor Steven Brondyke"
- **Start Date** (Required)
  - When the series begins
- **End Date** (Optional)
  - When the series ends
- **Series Image**
  - Upload button
  - Image preview
  - Remove image button
  - Recommended: 1200x675px
- **Active** (Checkbox)
  - Check to show on website

**Actions:**
- Fill in all required fields
- Upload an image
- Check "Active" to make visible
- Click "Create Series" or "Update Series"
- Click "Cancel" to go back

---

### 5. **Sermon List** (`/admin/sermons/series/:id/sermons`)

**What you'll see:**
- Series name at top
- "Add Sermon" button
- List of all sermons in the series:
  - Series order number (#1, #2, etc.)
  - Sermon title
  - Description
  - Speaker
  - Date
  - Link to YouTube video
- Buttons for each sermon:
  - "Edit" - Update sermon
  - "Delete" - Remove sermon

**Actions:**
- Add new sermons to the series
- Edit existing sermons
- Delete sermons
- View YouTube videos
- Reorder sermons (by editing series_order)

---

### 6. **Create/Edit Sermon** (`/admin/sermons/series/:id/sermon/new`)

**Form Fields:**
- **Sermon Title** (Required)
  - Example: "YHWH #1", "The Life of the Church - Part 3"
- **Speaker** (Required)
  - Defaults to "Pastor Steven Brondyke"
- **Sermon Date** (Required)
  - Date the sermon was preached
- **Series Order** (Required)
  - Number in the series (auto-fills)
- **Description** (Optional)
  - Brief description of the sermon
- **YouTube Video URL** (Optional)
  - Full YouTube URL
  - Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ

**Actions:**
- Fill in all required fields
- Paste YouTube URL
- Click "Create Sermon" or "Update Sermon"
- Click "Cancel" to go back

---

### 7. **Events Management** (`/admin/events`)

**What you'll see:**
- Information box explaining:
  - Events are managed in code
  - Location of events file
  - How to update events
  - Sunday service auto-updates

**Actions:**
- Read instructions
- Follow file path to edit events
- Update event details in code

---

### 8. **Church Settings** (`/admin/settings`)

**What you'll see:**
- Three main sections:
  1. **Church Information**
     - How to update contact info
     - Files to edit
  2. **Service Schedule**
     - How to update service times
     - Files to edit
  3. **About & Ministries Content**
     - How to update page content
     - Files to edit
- Quick reference with current info:
  - Address
  - Phone
  - Email
  - Service times

**Actions:**
- View file locations
- Follow instructions to edit
- Use quick reference for current info

---

### 9. **Content Management** (`/admin/content`)

**What you'll see:**
- Grid of cards for each page:
  - Home Page
  - About Page
  - Ministries Landing
  - Church Ministry
  - School Ministry
  - Youth & Children
  - Contact Page
  - Events Page
- Each card shows:
  - Page title
  - File path
  - Description
  - Editable sections
- Instructions section:
  - How to edit content
  - Step-by-step guide

**Actions:**
- Find the page you want to edit
- Note the file path
- Follow instructions to edit
- Push changes to GitHub

---

## 🎨 Design Features

### Color Coding
- **Blue** - Sermons (primary feature)
- **Green** - Events (calendar/scheduling)
- **Purple** - Settings (configuration)
- **Orange** - Content (pages/text)

### Visual Elements
- **Icons** - Every section has a clear icon
- **Cards** - Clean, modern card design
- **Gradients** - Subtle gradients for depth
- **Shadows** - Soft shadows for elevation
- **Animations** - Smooth fade-in animations
- **Hover Effects** - Interactive hover states

### Responsive Design
- **Desktop** - Full layout with all features
- **Tablet** - Adapted layout, still fully functional
- **Mobile** - Stacked layout, touch-friendly

---

## 🔄 User Flows

### Adding a New Sermon (Complete Flow)

```
1. Login at /admin/login
   ↓
2. Click "Sermon Series" on dashboard
   ↓
3. Find your series (or create new one)
   ↓
4. Click "Manage Sermons"
   ↓
5. Click "Add Sermon"
   ↓
6. Fill in form:
   - Title: "YHWH #7"
   - Speaker: "Pastor Steven Brondyke"
   - Date: "2025-02-09"
   - Series Order: 7 (auto-filled)
   - YouTube URL: "https://youtube.com/..."
   ↓
7. Click "Create Sermon"
   ↓
8. Success! Sermon appears on website immediately
   ↓
9. Click "View Live Site" to see it
```

### Creating a New Sermon Series (Complete Flow)

```
1. Login at /admin/login
   ↓
2. Click "Sermon Series" on dashboard
   ↓
3. Click "New Series" button
   ↓
4. Fill in form:
   - Name: "The Life of the Church"
   - Description: "A study of 1 Corinthians"
   - Speaker: "Pastor Steven Brondyke"
   - Start Date: "2025-02-01"
   ↓
5. Click "Upload Image"
   ↓
6. Select image from computer
   ↓
7. Wait for upload (shows preview)
   ↓
8. Check "Active" checkbox
   ↓
9. Click "Create Series"
   ↓
10. Success! Series appears on website
   ↓
11. Click "Manage Sermons" to add first sermon
```

---

## 💡 Pro Tips

### Sermon Management
- **Tip 1**: Upload series images before creating series
- **Tip 2**: Use consistent naming (e.g., "Series Name #1", "Series Name #2")
- **Tip 3**: Add descriptions for better SEO
- **Tip 4**: Mark old series as inactive instead of deleting

### Image Uploads
- **Tip 1**: Use 1200x675px images for best quality
- **Tip 2**: Compress images before uploading
- **Tip 3**: Use descriptive file names
- **Tip 4**: Keep images under 2MB for faster loading

### Content Updates
- **Tip 1**: Test changes locally before pushing
- **Tip 2**: Make small, incremental changes
- **Tip 3**: Keep a backup of original content
- **Tip 4**: Use comments in code to mark your changes

### Security
- **Tip 1**: Use strong passwords
- **Tip 2**: Don't share admin credentials
- **Tip 3**: Logout when done
- **Tip 4**: Change password regularly

---

## 🎓 Common Tasks

### Weekly Tasks
- [ ] Add new sermon from Sunday
- [ ] Update events for next week
- [ ] Review and publish pending content

### Monthly Tasks
- [ ] Review old sermon series
- [ ] Update service schedules if changed
- [ ] Check for broken YouTube links
- [ ] Review and update contact info

### Quarterly Tasks
- [ ] Archive old sermon series
- [ ] Update About page content
- [ ] Review and update ministries info
- [ ] Clean up unused images

---

## 📊 What Gets Updated Automatically

### Automatic Updates
- ✅ Sunday Morning Service date (updates to next Sunday)
- ✅ Latest 3 sermons on home page
- ✅ Sermon series order (by latest sermon date)
- ✅ Series preview images
- ✅ YouTube video embeds

### Manual Updates Required
- ⚠️ Three customizable events
- ⚠️ Contact information
- ⚠️ Service schedules
- ⚠️ Page content
- ⚠️ About page information

---

## 🎉 You're Ready!

You now have a complete understanding of your admin portal. Start by:

1. ✅ Following `ADMIN_SETUP.md` to set up
2. ✅ Reading `ADMIN_PORTAL_GUIDE.md` for details
3. ✅ Testing each feature
4. ✅ Adding your first sermon
5. ✅ Sharing access with your team

**Happy managing! 🚀**

