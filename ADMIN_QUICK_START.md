# Admin Portal - Quick Start Checklist
## Get Up and Running in 10 Minutes

---

## ✅ Pre-Flight Checklist

### Before You Begin
- [ ] You have access to Supabase Dashboard
- [ ] You have the project running locally (`npm run dev`)
- [ ] You have a code editor open
- [ ] You're ready to create your first admin user

---

## 🚀 Setup Steps (10 Minutes)

### Step 1: Set Up Storage (2 minutes)

1. Open [Supabase Dashboard](https://supabase.com/dashboard/project/drqgspfhpdimzegrkhmo)
2. Click **SQL Editor** in left sidebar
3. Click **New Query**
4. Open `setup-storage-bucket.sql` in your code editor
5. Copy all the SQL code
6. Paste into Supabase SQL Editor
7. Click **Run** button
8. ✅ You should see "Success. No rows returned"

---

### Step 2: Create Admin User (2 minutes)

1. In Supabase Dashboard, click **Authentication**
2. Click **Users** tab
3. Click **Add User** button (green, top right)
4. Fill in the form:
   ```
   Email: your-email@example.com
   Password: YourStrongPassword123!
   Auto Confirm User: ✅ (CHECK THIS BOX!)
   ```
5. Click **Create User**
6. ✅ You should see your user in the list

---

### Step 3: Test Login (2 minutes)

1. Make sure dev server is running:
   ```bash
   npm run dev
   ```
   
2. **Check the terminal output** - it will show your local URL (usually `http://localhost:5173/`)

3. **Manually type** the admin URL in your browser:
   ```
   http://localhost:5173/admin/login
   ```
   
   ⚠️ **Important Notes:**
   - There is **no button or link** to the admin portal on the public site (by design, for security)
   - You must **type the URL directly** in your address bar
   - The admin portal is at `/admin/login` - bookmark this for easy access!
   - Vite uses port **5173** by default (not 3000)

4. Enter your email and password
5. Click **Sign In**
6. ✅ You should see the Admin Dashboard!

---

### Step 4: Test Sermon Creation (4 minutes)

1. From dashboard, click **Sermon Series**
2. Click **New Series** button
3. Fill in the form:
   ```
   Series Name: Test Series
   Description: This is a test series
   Speaker: Pastor Steven Brondyke
   Start Date: 2025-02-01
   Active: ✅ (checked)
   ```
4. Click **Create Series**
5. ✅ You should see success message
6. Click **Manage Sermons**
7. Click **Add Sermon**
8. Fill in the form:
   ```
   Title: Test Sermon #1
   Speaker: Pastor Steven Brondyke
   Date: 2025-02-02
   Series Order: 1
   YouTube URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ
   ```
9. Click **Create Sermon**
10. ✅ You should see success message

---

### Step 5: Verify on Website (1 minute)

1. Open new tab to: `http://localhost:5173/sermons`
2. ✅ You should see "Test Series" in the list
3. Click on "Test Series"
4. ✅ You should see "Test Sermon #1"
5. Click play button
6. ✅ YouTube video should load

---

## 🎉 Success!

If all checkboxes are checked, your admin portal is working perfectly!

---

## 🧹 Clean Up Test Data (Optional)

1. Go back to Admin Portal
2. Click **Sermon Series**
3. Find "Test Series"
4. Click **Delete**
5. Confirm deletion
6. ✅ Test data removed

---

## 📝 Next Steps

Now that everything works:

1. **Delete test series** (if you created one)
2. **Create your real sermon series**
3. **Add your actual sermons**
4. **Upload real images**
5. **Test image upload** (try uploading a series image)
6. **Share admin access** with your team (create more users in Supabase)

---

## 🆘 Troubleshooting

### Can't Login
**Problem**: "Invalid login credentials"
**Solution**: 
- Check email and password are correct
- Verify user exists in Supabase → Authentication → Users
- Make sure "Auto Confirm User" was checked
- Try resetting password in Supabase

---

### Storage Error
**Problem**: "Storage bucket not found"
**Solution**:
- Go back to Step 1
- Make sure you ran the SQL script
- Check for any error messages in SQL Editor
- Verify bucket exists in Storage section

---

### Can't See Sermons
**Problem**: Sermons don't appear on website
**Solution**:
- Check series is marked as "Active"
- Verify sermon has a date
- Clear browser cache (Ctrl+Shift+R)
- Check browser console for errors

---

### Image Upload Fails
**Problem**: "Error uploading image"
**Solution**:
- Verify storage bucket exists
- Check bucket is set to "Public"
- Try a different image
- Check file size (under 50MB)
- Check file format (JPG, PNG, WebP)

---

## 📞 Still Having Issues?

1. Check browser console for errors (F12 → Console tab)
2. Check Supabase logs (Dashboard → Logs)
3. Review `ADMIN_PORTAL_GUIDE.md` for detailed help
4. Check `ADMIN_SETUP.md` for setup instructions

---

## ✅ Final Checklist

Before going live, make sure:

- [ ] Storage bucket is set up
- [ ] Admin user is created
- [ ] Login works
- [ ] Can create sermon series
- [ ] Can add sermons
- [ ] Can upload images
- [ ] Sermons appear on website
- [ ] YouTube videos play
- [ ] Can edit sermons
- [ ] Can delete sermons
- [ ] Logout works
- [ ] Test data is cleaned up

---

## 🎊 You're All Set!

Your admin portal is ready to use. Time to add your real content!

**Estimated time to add a sermon**: 2 minutes
**Estimated time to create a series**: 3 minutes

---

## 📚 Documentation Reference

- **Setup**: `ADMIN_SETUP.md`
- **Usage Guide**: `ADMIN_PORTAL_GUIDE.md`
- **Features**: `ADMIN_PORTAL_FEATURES.md`
- **Summary**: `ADMIN_PORTAL_SUMMARY.md`
- **This File**: `ADMIN_QUICK_START.md`

---

**Ready to manage your church website like a pro! 🚀**

