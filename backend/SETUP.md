# MongoDB Atlas Setup Instructions

## 🚨 IMPORTANT: Fix .env File First
If your server is crashing, your `.env` file has formatting issues:

### Fix Steps:
1. **Delete** the current `.env` file in `backend` folder
2. **Create new** `.env` file with **EXACTLY** this content (no extra spaces/lines):

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<dbName>?retryWrites=true&w=majority
PORT=5000
EMAIL_FROM=noreply@shreyasboutique.com
ADMIN_EMAIL=admin@shreyasboutique.com
```

## 1. Create .env file
In the `backend` folder, create a file named `.env` (not .env.example)

## 2. Add MongoDB Atlas Connection
Copy this content to your `.env` file:

```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<dbName>?retryWrites=true&w=majority
PORT=5000
EMAIL_FROM=noreply@shreyasboutique.com
ADMIN_EMAIL=admin@shreyasboutique.com
```

## 3. Important Notes
- ✅ All data will be stored on MongoDB Atlas (cloud)
- ❌ No data will be stored locally or in Compass
- 🔒 Keep your .env file secure and never commit to git
- 🌐 Your database name is: `boutique`
- 📝 **No extra spaces or blank lines in .env**

## 4. Start the Server
```bash
cd backend
npm install
npm start
```

## 5. Verify Connection
You should see these messages:
- 🔗 MongoDB URI: mongodb+srv://<your-user>...
- ✅ MongoDB Atlas Connected Successfully
- 📍 Database: boutique
- 🌐 Connected to MongoDB Atlas
- Server running on port 5000

## 6. Atlas Dashboard
Access your database at: https://cloud.mongodb.com
- Login with your MongoDB account
- Navigate to your project
- View the `boutique` database

## 🔧 Troubleshooting
If server crashes:
1. Check `.env` file has no extra spaces
2. Ensure MongoDB URI is on single line
3. Verify Atlas cluster is running
4. Check network connection
