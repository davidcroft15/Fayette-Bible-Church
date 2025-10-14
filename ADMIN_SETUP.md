# Admin Portal Setup Guide
## Quick Start for Fayette Bible Church

---

## ⚡ Quick Setup (5 Minutes)

### Step 1: Create Storage Bucket

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/drqgspfhpdimzegrkhmo)
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `setup-storage-bucket.sql`
5. Click **Run**

### Step 2: Create Your First Admin User

1. In Supabase Dashboard, click **Authentication** in the left sidebar
2. Click **Users**
3. Click **Add User** (green button)
4. Fill in:
   - **Email**: Your email address
   - **Password**: Create a strong password
   - **Auto Confirm User**: ✅ Check this box
5. Click **Create User**

### Step 3: Test the Admin Portal

1. Start your development server:
   ```bash
   cd "/Users/davidcroft/Documents/Fayette Bible Church"
   npm run dev
   ```

2. Open your browser to: `http://localhost:5173/admin/login`

3. Login with the email and password you just created

4. You should see the Admin Dashboard! 🎉

---

## 🎯 What You Can Do Now

### ✅ Sermon Management
- Create new sermon series
- Add sermons to series
- Upload sermon series images
- Edit existing sermons
- Delete sermons

### ✅ View Events
- See current events setup
- Get instructions for updating events

### ✅ View Settings
- See where to update contact info
- Find files for schedule changes

### ✅ Content Management
- See all editable pages
- Get file locations for each page

---

## 🚀 Deploy to Production

Once you've tested locally, push to GitHub and it will automatically deploy:

```bash
git add .
git commit -m "Add admin portal"
git push origin main
```

Then access your admin portal at:
```
https://your-vercel-url.com/admin/login
```

---

## 📝 Important Notes

### Security
- ✅ All admin routes are protected
- ✅ Only authenticated users can access
- ✅ Sessions expire after 7 days
- ✅ No admin routes are exposed to public

### Image Uploads
- Images are stored in Supabase Storage
- Automatically optimized and served
- Public URLs generated automatically
- No file size limits (within reason)

### Database
- All sermon data is in Supabase
- Changes are instant
- Automatic backups
- Can rollback if needed

---

## 🎨 Customization

### Change Admin Email
Edit `src/pages/admin/Login.tsx` to change the placeholder email

### Add More Admins
Just create more users in Supabase Authentication

### Customize Dashboard
Edit `src/pages/admin/Dashboard.tsx` to add/remove sections

---

## 🆘 Troubleshooting

### "Can't connect to Supabase"
- Check your `.env` file has correct Supabase credentials
- Verify Supabase project is running

### "Storage bucket not found"
- Run the `setup-storage-bucket.sql` script
- Check bucket name is exactly `sermon-series-images`

### "Authentication failed"
- Verify user exists in Supabase
- Check email and password are correct
- Try resetting password in Supabase

---

## 📚 Next Steps

1. ✅ Complete this setup
2. ✅ Test creating a sermon series
3. ✅ Test adding a sermon
4. ✅ Test uploading an image
5. ✅ Push to GitHub
6. ✅ Test on production

---

## 🎉 You're All Set!

Your admin portal is now ready to use. Check out `ADMIN_PORTAL_GUIDE.md` for detailed usage instructions.

**Questions?** Refer to the full guide or check the inline help in each admin page.

