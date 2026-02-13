# Google OAuth Setup Instructions

To enable Google authentication in your app, follow these steps:

## 1. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API"
   - Click "Enable"

4. Create OAuth credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Select "Web application"
   - Add authorized JavaScript origins:
     - `http://localhost:5173`
     - `http://localhost:5174`
     - Your production domain
   - Add authorized redirect URIs (if needed):
     - `http://localhost:5173`
     - `http://localhost:5174`
     - Your production domain
   - Click "Create"

5. Copy your **Client ID**

## 2. Configure Your App

Open `src/App.tsx` and replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID:

```tsx
<GoogleOAuthProvider clientId="912217934633-19s62h2rae4qqnihm3b8q1420jp35a6g.apps.googleusercontent.com">
```

## 3. Test the Login

1. Start your dev server: `npm run dev`
2. Go to the login page
3. Click "Continue with Google"
4. Sign in with your Google account

## Important Notes

- **For Production**: Use environment variables to store your Client ID
  - Create a `.env` file with: `VITE_GOOGLE_CLIENT_ID=your_client_id`
  - Update App.tsx to use: `clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}`
  - Add `.env` to your `.gitignore`

- **Security**: Never commit your Client ID to a public repository

- **Backend Integration**: In a real application, you should:
  1. Send the Google token to your backend
  2. Verify the token on the server
  3. Create a session/JWT for your app
  4. Return user data

## Current Demo Behavior

The current implementation:
- Stores authentication state in localStorage
- Logs the Google response to console
- Redirects to dashboard on success
- Works as a demo without backend verification

For production, implement proper backend authentication!
