# Deployment Checklist
## Admin Portal Ready for Production

---

## ✅ Pre-Deployment Checklist

### 1. Database Setup
- [ ] Supabase project is set up
- [ ] All tables exist (`sermon_series`, `sermons`)
- [ ] Storage bucket `sermon-series-images` is created
- [ ] Storage policies are configured (run `setup-storage-bucket.sql`)
- [ ] Sample data is loaded (optional)

### 2. Authentication Setup
- [ ] At least one admin user is created in Supabase
- [ ] Admin user email is confirmed
- [ ] Admin credentials are saved securely
- [ ] Test login works locally

### 3. Environment Variables
- [ ] `.env` file exists locally
- [ ] Supabase URL is correct
- [ ] Supabase anon key is correct
- [ ] Environment variables are set in Vercel dashboard

### 4. Local Testing
- [ ] `npm run dev` works without errors
- [ ] Can login to admin portal
- [ ] Can create sermon series
- [ ] Can upload images
- [ ] Can add sermons
- [ ] Can edit sermons
- [ ] Can delete sermons
- [ ] Sermons appear on public website
- [ ] YouTube videos play correctly
- [ ] All admin pages load without errors

### 5. Code Quality
- [ ] No TypeScript errors (`npm run build`)
- [ ] No linting errors
- [ ] All files are saved
- [ ] Git status is clean (or changes are committed)

---

## 🚀 Deployment Steps

### Step 1: Commit Changes

```bash
cd "/Users/davidcroft/Documents/Fayette Bible Church"
git add .
git commit -m "Add admin portal with sermon management"
git push origin main
```

### Step 2: Verify Vercel Build

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Find your project
3. Watch the deployment progress
4. Wait for "Ready" status
5. Check for any build errors

### Step 3: Test Production

1. Visit your production URL
2. Test public pages:
   - [ ] Home page loads
   - [ ] Sermons page loads
   - [ ] Series page loads
   - [ ] Videos play
   - [ ] Images load
3. Test admin portal:
   - [ ] Can access `/admin/login`
   - [ ] Can login with credentials
   - [ ] Dashboard loads
   - [ ] Can view sermon management
   - [ ] Can create test sermon
   - [ ] Can upload test image
   - [ ] Can delete test sermon

### Step 4: Clean Up Test Data

1. Login to admin portal
2. Delete any test sermons/series
3. Verify public site looks clean

---

## 🔒 Security Checklist

### Authentication
- [ ] Only authorized users can access admin
- [ ] Login redirects work correctly
- [ ] Logout works correctly
- [ ] Protected routes redirect to login
- [ ] Session expiration works

### Database
- [ ] Row Level Security (RLS) is enabled
- [ ] Policies are configured correctly
- [ ] Anonymous users can read sermons
- [ ] Only authenticated users can write

### Storage
- [ ] Storage bucket is public (for images)
- [ ] Only authenticated users can upload
- [ ] File size limits are reasonable
- [ ] File types are restricted

---

## 📋 Post-Deployment Tasks

### Immediate (Day 1)
- [ ] Share admin credentials with authorized staff
- [ ] Provide link to admin portal
- [ ] Share `ADMIN_QUICK_START.md` guide
- [ ] Test with actual sermon data
- [ ] Monitor for any errors

### Week 1
- [ ] Train staff on admin portal
- [ ] Add real sermon series
- [ ] Upload sermon images
- [ ] Add recent sermons
- [ ] Update events
- [ ] Update contact info if needed

### Month 1
- [ ] Review admin portal usage
- [ ] Gather feedback from staff
- [ ] Check for any issues
- [ ] Optimize based on usage
- [ ] Add more admin users if needed

---

## 🆘 Troubleshooting

### Build Fails on Vercel

**Check:**
- [ ] All environment variables are set in Vercel
- [ ] TypeScript has no errors locally
- [ ] All imports are correct
- [ ] No missing dependencies

**Fix:**
```bash
# Test build locally
npm run build

# Check for errors
npm run lint
```

### Can't Login to Admin

**Check:**
- [ ] User exists in Supabase Authentication
- [ ] User email is confirmed
- [ ] Password is correct
- [ ] Supabase project is running
- [ ] Environment variables are correct

**Fix:**
- Reset password in Supabase
- Create new admin user
- Check browser console for errors

### Images Not Uploading

**Check:**
- [ ] Storage bucket exists
- [ ] Bucket is set to public
- [ ] Storage policies are configured
- [ ] File size is reasonable
- [ ] File format is supported

**Fix:**
- Run `setup-storage-bucket.sql` again
- Check Supabase Storage logs
- Try different image

### Sermons Not Appearing

**Check:**
- [ ] Series is marked as "Active"
- [ ] Sermon has a date
- [ ] Database connection is working
- [ ] No JavaScript errors in console

**Fix:**
- Check series active status
- Verify data in Supabase
- Clear browser cache
- Check network tab for API errors

---

## 📊 Monitoring

### What to Monitor

**Daily:**
- [ ] Admin portal is accessible
- [ ] New sermons appear correctly
- [ ] Images load properly
- [ ] No error messages

**Weekly:**
- [ ] Check Vercel analytics
- [ ] Review Supabase logs
- [ ] Check storage usage
- [ ] Monitor page load times

**Monthly:**
- [ ] Review admin portal usage
- [ ] Check for security updates
- [ ] Update dependencies if needed
- [ ] Review and archive old content

---

## 🎉 Success Criteria

Your deployment is successful when:

- ✅ Admin portal is accessible at `/admin/login`
- ✅ Authorized users can login
- ✅ Sermons can be created/edited/deleted
- ✅ Images can be uploaded
- ✅ Changes appear on public site immediately
- ✅ No errors in browser console
- ✅ No errors in Vercel logs
- ✅ No errors in Supabase logs
- ✅ Staff can use admin portal without help
- ✅ Public site remains fast and responsive

---

## 📞 Support Contacts

### Technical Issues
- **Vercel**: Check dashboard for build logs
- **Supabase**: Check dashboard for database logs
- **Browser**: Check console for JavaScript errors

### Documentation
- **Quick Start**: `ADMIN_QUICK_START.md`
- **Full Guide**: `ADMIN_PORTAL_GUIDE.md`
- **Features**: `ADMIN_PORTAL_FEATURES.md`
- **Setup**: `ADMIN_SETUP.md`

---

## 🎊 You're Live!

Once all checkboxes are checked, your admin portal is live and ready to use!

**Next Steps:**
1. Share admin access with your team
2. Start adding real content
3. Update events weekly
4. Monitor for any issues
5. Enjoy your new admin portal! 🚀

---

**Deployment Date**: _____________
**Deployed By**: _____________
**Admin Users Created**: _____________
**Production URL**: _____________

---

**Congratulations on your successful deployment! 🎉**

