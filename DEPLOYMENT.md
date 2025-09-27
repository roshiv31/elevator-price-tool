# 🚀 Elevator Parts Tool - Deployment Guide

## **Free Deployment Options (No Domain Purchase Required)**

### **Option 1: Vercel (Recommended)**
**Cost: FREE** - Perfect for testing and small teams

1. **Sign up for Vercel** (https://vercel.com)
2. **Connect your GitHub repository**
3. **Deploy automatically** - Vercel will detect Next.js and deploy
4. **Get a free URL** like: `https://your-app-name.vercel.app`

**Steps:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from your project directory
vercel

# Follow the prompts:
# - Link to existing project? No
# - Project name: elevator-parts-tool
# - Directory: ./
# - Override settings? No
```

### **Option 2: Netlify**
**Cost: FREE** - Great alternative to Vercel

1. **Sign up for Netlify** (https://netlify.com)
2. **Connect your GitHub repository**
3. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `out`
4. **Get a free URL** like: `https://your-app-name.netlify.app`

### **Option 3: Railway**
**Cost: FREE** - Good for full-stack apps

1. **Sign up for Railway** (https://railway.app)
2. **Connect your GitHub repository**
3. **Auto-deploy** from your main branch
4. **Get a free URL** like: `https://your-app-name.railway.app`

## **Environment Variables Setup**

Before deploying, you need to set up your environment variables:

### **For Vercel:**
1. Go to your project dashboard
2. Settings → Environment Variables
3. Add:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

### **For Netlify:**
1. Site settings → Environment variables
2. Add the same variables as above

## **Database Setup**

1. **Run the database update script** in Supabase SQL Editor:
   ```sql
   -- Add new pricing columns to elevator_parts table
   ALTER TABLE elevator_parts 
   ADD COLUMN IF NOT EXISTS price_myr TEXT,
   ADD COLUMN IF NOT EXISTS price_sgd TEXT,
   ADD COLUMN IF NOT EXISTS specifications JSONB;
   ```

2. **Verify your Supabase connection** is working

## **Custom Domain (Optional)**

If you want a custom domain later:

### **Vercel:**
1. Go to project settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### **Domain Providers:**
- **Namecheap**: ~$10/year
- **GoDaddy**: ~$12/year
- **Google Domains**: ~$12/year

## **Team Testing Setup**

### **Share the URL:**
- **Vercel**: `https://your-app-name.vercel.app`
- **Netlify**: `https://your-app-name.netlify.app`

### **Test Scenarios:**
1. **Search "wire rope"** - Should show elevator-specific wire ropes
2. **Search "kone motor"** - Should show KONE elevator motors
3. **Search "brake"** - Should show elevator brake systems
4. **Check multi-currency pricing** (USD, MYR, SGD)
5. **Verify unique links** for each product

## **Monitoring & Analytics**

### **Free Analytics:**
- **Vercel Analytics**: Built-in with Vercel
- **Google Analytics**: Add tracking code
- **Supabase Dashboard**: Monitor database usage

## **Scaling Considerations**

### **Current Setup (Free Tier):**
- ✅ **Vercel**: 100GB bandwidth/month
- ✅ **Supabase**: 500MB database, 50,000 monthly active users
- ✅ **Perfect for team testing**

### **When to Upgrade:**
- **High traffic** (>1000 users/day)
- **Large database** (>500MB)
- **Custom domain** needed

## **Quick Deploy Commands**

```bash
# Option 1: Vercel (Recommended)
npm install -g vercel
vercel

# Option 2: Build for static export
npm run build
npm run export

# Option 3: Deploy to any static hosting
npm run build
# Upload 'out' folder to your hosting provider
```

## **Support & Troubleshooting**

### **Common Issues:**
1. **Environment variables not set** → Check deployment platform settings
2. **Database connection errors** → Verify Supabase credentials
3. **Build failures** → Check for TypeScript errors

### **Get Help:**
- **Vercel Support**: Built-in chat support
- **Supabase Support**: Discord community
- **Next.js Documentation**: https://nextjs.org/docs

---

## **🎯 Recommended Deployment Path**

1. **Start with Vercel** (free, easiest)
2. **Test with your team** using the free URL
3. **Add custom domain** when ready for production
4. **Scale up** if needed

**Your team can start testing immediately with a free Vercel deployment!** 🚀 