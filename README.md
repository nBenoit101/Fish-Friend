# FishFriend

FishFriend is a mobile app for sharing photos of your fishing catches with friends. It is built with React Native (Expo), TypeScript, and Supabase.

## How the Code Is Organized

- `App.tsx` – Sets up navigation and checks whether the user is logged in.
- `index.ts` – Starts the app.
- `lib/supabase.ts` – Connects the app to Supabase.
- `screens/LoginScreen.tsx` – The login screen.
- `screens/FeedScreen.tsx` – The feed of friends' catches.

## How AI Was Used

I used Claude to assist with the stacknavigator in `App.tsx`.

## What Is Implemented

- Login with email and password using Supabase Auth
- Staying logged in after closing the app
- Logging out
- Navigation between the login and feed screens
- A feed screen showing catches

## What Is Partially Implemented or Not Working Yet

- The feed shows mock (fake) data, not real catches from the database.
- Photos are placeholders. Users cannot upload photos yet.
- There is no sign-up screen. Accounts are added manually in Supabase.
- Friends and adding catches are not built yet.
- A `profiles` table exists in Supabase, but the app does not use it yet.

## How to Run

1. Run `npm install`.
2. Create a `.env` file with your Supabase URL and publishable key.
3. Run `npx expo start`.