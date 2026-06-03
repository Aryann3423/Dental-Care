# BrightSmile Dental Clinic - Deployment & Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- MongoDB Atlas account (free tier available)
- Gmail account with app password (for email notifications)
- Twilio account (for WhatsApp notifications)

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root by copying `.env.example`:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual credentials:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/brightsmile?retryWrites=true&w=majority
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
ADMIN_EMAIL=admin@brightsmile.dental
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
CLINIC_WHATSAPP_NUMBER=whatsapp:+919971001483
NODE_ENV=development
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

---

## Setup Instructions

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with a strong password
4. Whitelist your IP address
5. Click "Connect" → "Drivers" → Copy the connection string
6. Replace `<username>`, `<password>`, and database name in your `.env.local`

**Example URI:**
```
mongodb+srv://myuser:mypassword@cluster0.mongodb.net/brightsmile?retryWrites=true&w=majority
```

### Gmail App Password Setup

1. Enable 2-step verification on your Google account
2. Go to [Google Account Security](https://myaccount.google.com/security)
3. Generate an "App Password" for Mail
4. Copy the 16-character password
5. Add to `.env.local`:
   ```env
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASSWORD=abcdefghijklmnop
   ```

### Twilio WhatsApp Setup

1. Create a [Twilio account](https://www.twilio.com/console)
2. Get your Account SID and Auth Token from the Dashboard
3. Set up WhatsApp integration:
   - Go to Messaging → Try it out → Send an SMS
   - Select WhatsApp
   - Follow the setup wizard
4. Get your Twilio WhatsApp number (usually `+14155238886`)
5. Add to `.env.local`:
   ```env
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxx
   TWILIO_AUTH_TOKEN=your_auth_token_here
   TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
   CLINIC_WHATSAPP_NUMBER=whatsapp:+919971001483
   ```

---

## Features Implemented

### ✅ Phone Number Updates
- Replaced all phone numbers with: **+91 997001483**
- Updated in:
  - Navigation bar
  - Footer
  - Contact section
  - FAQ section
  - Emergency care section
  - All CTA buttons

### ✅ Click-to-Call Functionality
- All phone numbers use `tel:` links
- Format: `<a href="tel:+91997001483">+91 997001483</a>`
- Works on mobile devices to open native dialer
- Hover effects and accessibility labels included

### ✅ Appointment Booking System
**Collects:**
- Full Name
- Phone Number
- Email
- Appointment Date (with date picker)
- Appointment Time (with time picker)
- Treatment Type (dropdown with all services)
- Optional Message

**Validations:**
- Frontend: Real-time validation with user feedback
- Backend: Server-side validation before database storage
- Input sanitization to prevent XSS attacks

### ✅ Email Notifications

**Admin Notification Email:**
- Sent to configured admin email
- Includes all appointment details
- Patient contact information for easy follow-up
- Click-to-call and reply-to email functionality

**Patient Confirmation Email:**
- Sent to patient's email
- Confirms appointment request received
- Instructions for next steps
- Clinic contact information
- Professional HTML formatting

### ✅ WhatsApp Notifications

**Automatic Message Sent to Clinic:**
```
New Appointment Booking

Name: John Smith
Phone: +91 9970014830
Email: john@example.com
Date: 2026-06-15
Time: 14:30
Treatment: Teeth Whitening
Message: Interested in the whitening service
```

### ✅ Database Storage

**MongoDB Collection: `appointments`**

Schema:
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String,
  email: String,
  date: String,
  time: String,
  treatment: String,
  message: String (optional),
  status: String (pending/confirmed/cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

### ✅ Success & Error Handling

**User Feedback:**
- Loading spinner during submission
- Success toast: "Appointment booked successfully"
- Specific error toasts for each field
- Rate limiting message if too many requests
- Network error handling

**Duplicate Prevention:**
- Rate limiting (5 requests per hour per IP)
- Form data reset after successful submission
- Prevents rapid-fire submissions

### ✅ Security Features

- **Server-side validation**: All data validated on backend
- **Input sanitization**: Removes malicious content
- **Rate limiting**: 5 requests per IP per hour
- **Environment variables**: All secrets in `.env.local`
- **CORS headers**: Proper cross-origin handling
- **XSS prevention**: HTML escaping in email templates
- **Email validation**: RFC-compliant email checking
- **Phone validation**: International phone number format support

---

## Deployment to Vercel

### 1. Push Code to GitHub

```bash
git add .
git commit -m "Add complete appointment booking system"
git push origin main
```

### 2. Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Select your GitHub repository
4. Select the project root directory
5. Click "Deploy"

### 3. Add Environment Variables to Vercel

1. Go to Project Settings → Environment Variables
2. Add each variable from `.env.example`:

```
MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/brightsmile?retryWrites=true&w=majority
EMAIL_SERVICE = gmail
EMAIL_USER = your-email@gmail.com
EMAIL_PASSWORD = your-app-password
ADMIN_EMAIL = admin@brightsmile.dental
TWILIO_ACCOUNT_SID = ACxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN = your_auth_token
TWILIO_WHATSAPP_NUMBER = whatsapp:+14155238886
CLINIC_WHATSAPP_NUMBER = whatsapp:+919971001483
NODE_ENV = production
NEXT_PUBLIC_API_URL = https://your-domain.vercel.app
```

### 4. Redeploy After Environment Variables

```bash
git push
# OR manually redeploy from Vercel dashboard
```

### 5. Test Deployment

1. Visit your Vercel URL
2. Go to Book Appointment page
3. Fill form and submit
4. Verify:
   - ✓ Admin email received
   - ✓ Patient confirmation email received
   - ✓ WhatsApp message received
   - ✓ Data appears in MongoDB
   - ✓ Success toast shown

---

## Folder Structure

```
brightsmile-dental/
├── app/
│   ├── api/
│   │   └── appointments/
│   │       └── submit/
│   │           └── route.ts          # API endpoint
│   ├── page.tsx
│   ├── about/
│   ├── services/
│   ├── book-appointment/
│   └── [other pages]
├── components/
│   ├── sections/
│   │   ├── AppointmentForm.tsx       # Updated with functionality
│   │   └── [other sections]
│   └── ui/
├── lib/
│   ├── mongodb.ts                    # MongoDB connection
│   ├── models/
│   │   └── Appointment.ts            # Mongoose schema
│   ├── email.ts                      # Email service
│   ├── whatsapp.ts                   # WhatsApp notifications
│   ├── validation.ts                 # Input validation
│   ├── rateLimit.ts                  # Rate limiting
│   ├── data.ts                       # Updated with new phone
│   └── [other utilities]
├── .env.example                      # Environment template
├── package.json                      # Updated dependencies
└── [other config files]
```

---

## NPM Packages Added

```json
{
  "mongodb": "^6.3.0",
  "mongoose": "^8.0.0",
  "nodemailer": "^6.9.0",
  "react-hot-toast": "^2.4.1",
  "twilio": "^4.0.0",
  "validator": "^13.11.0",
  "@types/nodemailer": "^6.4.0"
}
```

---

## API Endpoint

### POST /api/appointments/submit

**Request:**
```json
{
  "name": "John Smith",
  "phone": "+91 9970014830",
  "email": "john@example.com",
  "date": "2026-06-15",
  "time": "14:30",
  "treatment": "Teeth Whitening",
  "message": "Optional message"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Appointment booked successfully. We'll confirm your appointment within 24 hours.",
  "appointmentId": "507f1f77bcf86cd799439011"
}
```

**Error Response (400/429/500):**
```json
{
  "error": "Error message here",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

---

## Troubleshooting

### Emails Not Sending
- Check Gmail app password is correct
- Verify "Less secure app access" is enabled
- Check ADMIN_EMAIL is correct
- Look at server logs for errors

### WhatsApp Not Working
- Verify Twilio credentials are correct
- Check WhatsApp phone numbers include country code (+91)
- Confirm WhatsApp numbers are confirmed in Twilio dashboard
- Check account has sufficient credits

### MongoDB Connection Issues
- Verify connection string format
- Check IP whitelist includes your IP
- Confirm database user password
- Use MongoDB Compass to test connection

### Form Not Submitting
- Check browser console for errors
- Verify API endpoint is accessible
- Check rate limiting hasn't triggered (5 requests/hour)
- Ensure all environment variables are set

---

## Support

For issues or questions:
- Email: hello@brightsmile.dental
- Phone: +91 997001483
- WhatsApp: +91 997001483

---

## Next Steps

1. Configure all environment variables
2. Test locally with `npm run dev`
3. Deploy to Vercel
4. Test all features on production
5. Monitor appointment bookings in MongoDB
6. Set up admin notification email alerts

**Your appointment booking system is now live!** 🎉
