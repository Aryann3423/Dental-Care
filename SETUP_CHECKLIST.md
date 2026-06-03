# Setup Checklist - BrightSmile Appointment System

## Pre-Deployment (Local Testing)

### 1. Dependencies
- [ ] Run `npm install` to install all packages
- [ ] Verify no dependency conflicts
- [ ] Check `node_modules` created successfully

### 2. MongoDB Atlas
- [ ] Create MongoDB Atlas account
- [ ] Create free cluster
- [ ] Create database user with strong password
- [ ] Whitelist your local IP and Vercel IPs (0.0.0.0/0 for production)
- [ ] Get connection string
- [ ] Test connection with MongoDB Compass

### 3. Email Configuration (Gmail)
- [ ] Enable 2-step verification on Google account
- [ ] Generate App Password for Gmail
- [ ] Store app password securely
- [ ] Test email sending locally

### 4. Twilio WhatsApp
- [ ] Create Twilio account
- [ ] Get Account SID and Auth Token
- [ ] Set up WhatsApp integration
- [ ] Get Twilio WhatsApp number
- [ ] Add your clinic's WhatsApp number to Twilio
- [ ] Test WhatsApp message sending

### 5. Environment Variables
- [ ] Create `.env.local` file
- [ ] Copy all variables from `.env.example`
- [ ] Fill in all credentials
- [ ] Verify `.env.local` is in `.gitignore` (don't commit)

### 6. Local Testing
- [ ] Run `npm run dev`
- [ ] Navigate to /book-appointment page
- [ ] Fill appointment form with test data
- [ ] Submit appointment
- [ ] Verify:
  - [ ] Success toast appears
  - [ ] Success page shows
  - [ ] Admin email received with details
  - [ ] Patient confirmation email received
  - [ ] WhatsApp message received on clinic number
  - [ ] Data saved in MongoDB

### 7. Phone Number Verification
- [ ] All pages show 91 9971001483
- [ ] Phone links work (tel: links)
- [ ] Contact page has correct number
- [ ] Footer has correct number
- [ ] FAQ has correct number
- [ ] Navigation has correct number
- [ ] Emergency section has correct number

## Deployment to Vercel

### 1. GitHub Setup
- [ ] Initialize git repo: `git init`
- [ ] Add all files: `git add .`
- [ ] Commit: `git commit -m "Add appointment system"`
- [ ] Create GitHub repo
- [ ] Push to GitHub: `git push origin main`

### 2. Vercel Connection
- [ ] Sign in to Vercel
- [ ] Connect GitHub account
- [ ] Import your repository
- [ ] Select project root directory
- [ ] Click Deploy

### 3. Vercel Environment Variables
In Vercel dashboard → Settings → Environment Variables, add:
- [ ] MONGODB_URI (from MongoDB Atlas)
- [ ] EMAIL_SERVICE = "gmail"
- [ ] EMAIL_USER (your Gmail)
- [ ] EMAIL_PASSWORD (app password)
- [ ] ADMIN_EMAIL (where to send notifications)
- [ ] TWILIO_ACCOUNT_SID
- [ ] TWILIO_AUTH_TOKEN
- [ ] TWILIO_WHATSAPP_NUMBER
- [ ] CLINIC_WHATSAPP_NUMBER
- [ ] NODE_ENV = "production"
- [ ] NEXT_PUBLIC_API_URL (your Vercel URL)

### 4. Production Testing
- [ ] Wait for Vercel deployment to complete
- [ ] Visit your production URL
- [ ] Navigate to /book-appointment
- [ ] Fill and submit appointment form
- [ ] Verify all notifications received
- [ ] Check MongoDB for record

### 5. Whitelist Vercel IPs in MongoDB
- [ ] Go to MongoDB Atlas → Security → Network Access
- [ ] Add 0.0.0.0/0 to allow all Vercel servers
- [ ] OR find Vercel IP ranges and whitelist specific IPs

### 6. Monitor & Maintain
- [ ] Check Vercel deployments are successful
- [ ] Monitor appointment bookings in MongoDB
- [ ] Review email and WhatsApp logs
- [ ] Set up error notifications
- [ ] Test appointment flow monthly

## Files Created/Modified

### New Files Created
- [ ] `lib/mongodb.ts` - Database connection
- [ ] `lib/models/Appointment.ts` - Mongoose schema
- [ ] `lib/email.ts` - Email service
- [ ] `lib/whatsapp.ts` - WhatsApp notifications
- [ ] `lib/validation.ts` - Input validation
- [ ] `lib/rateLimit.ts` - Rate limiting
- [ ] `app/api/appointments/submit/route.ts` - API endpoint
- [ ] `.env.example` - Environment template
- [ ] `DEPLOYMENT_GUIDE.md` - Setup instructions

### Files Modified
- [ ] `package.json` - Added new dependencies
- [ ] `lib/data.ts` - Updated phone numbers
- [ ] `components/sections/AppointmentForm.tsx` - Full functionality

## Security Checklist

- [ ] `.env.local` added to `.gitignore`
- [ ] `.env.example` created with placeholder values
- [ ] No credentials committed to GitHub
- [ ] Input validation enabled on frontend and backend
- [ ] Rate limiting active (5 requests/hour per IP)
- [ ] XSS protection in email templates
- [ ] CORS headers configured
- [ ] MongoDB connection using encrypted password
- [ ] Twilio credentials in environment variables only

## Post-Deployment

- [ ] Set up email forwarding for admin notifications
- [ ] Create WhatsApp group for appointment alerts
- [ ] Set appointment confirmation reminder
- [ ] Create admin dashboard for viewing appointments (future feature)
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Configure email domain for better deliverability
- [ ] Test appointment reminder emails

## Support Information

**If issues arise:**
1. Check Vercel build logs
2. Check MongoDB connection in Atlas
3. Verify environment variables are set
4. Test API endpoint directly with curl/Postman
5. Check browser console for errors
6. Review server logs in Vercel

---

**Status:** Ready for deployment ✅
**Last Updated:** 2026-06-01
