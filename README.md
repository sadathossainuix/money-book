# My money book: setup guide (phone only)

You'll set up three free things, all from Chrome on your Android phone:

1. **Firebase** (by Google) for Google sign-in and to store your data.
2. **GitHub Pages** to host the app's files at your own web address.
3. **Install** the app on your phone.

It takes about 20–30 minutes the first time, and it's all free.

**Tip:** Firebase and GitHub are easier to use on a phone if you turn on Chrome's **⋮ → Desktop site**. Zoom in with two fingers when the text is small.

---

## Part 0: Unzip the files

1. Download **money-book-app.zip** from the chat.
2. Open the **Files** app (Files by Google), go to **Downloads**, tap the zip and choose **Extract**.
3. You now have a folder **money-book-app** with these files:
   `index.html`, `firebase-config.js`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `firestore.rules`, `README.md`

---

## Part 1: Firebase (Google sign-in and database)

**1. Create the project**
- Go to **console.firebase.google.com** and sign in with your Google account.
- Tap **Create a project** (or **Add project**).
- Name it `money-book`, tap **Continue**, turn **Google Analytics off**, then tap **Create project**.

**2. Turn on Google sign-in**
- In the left menu (☰), open **Build → Authentication → Get started**.
- Under **Sign-in method**, tap **Google**, switch it **on**, choose your email as the support email, then tap **Save**.

**3. Create the database**
- In the menu, open **Build → Firestore Database → Create database**.
- Location: choose **asia-south1 (Mumbai)**, the closest to Bangladesh. You can't change this later.
- Choose **Start in production mode**, then tap **Create**.
- Open the **Rules** tab and delete everything there.
- Paste the text from the file `firestore.rules`, which is this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

- Tap **Publish**.

**4. Get your app settings**
- Tap the **⚙️ gear → Project settings**.
- Scroll to **Your apps** and tap the **Web** icon `</>`.
- Nickname: `money-book`. Leave Hosting unticked and tap **Register app**.
- You'll see a block of code containing `const firebaseConfig = { ... }`.
- Copy the lines **between `{` and `}`** (apiKey, authDomain, projectId, and the rest) and keep them for Part 2.
- You can find them again later under **Project settings → Your apps**.

---

## Part 2: GitHub Pages (your app's web address)

**5. Create an account and repository**
- Go to **github.com** and sign up. Pick a short username, for example `sadat-bd`.
- Tap **+ → New repository**.
- Name it `money-book`, make it **Public**, then tap **Create repository**.

**6. Upload the files**
- On the new repository page, tap **uploading an existing file** (or **Add file → Upload files**).
- Tap **choose your files**, open the **money-book-app** folder, and select **all the files** (long-press the first one, then tap the others).
- Tap **Commit changes**.

**7. Paste your Firebase settings**
- In the repository, tap **firebase-config.js**, then the **✏️ pencil** (Edit).
- Replace the lines between `{` and `}` with the ones you copied in step 4. Keep `window.FIREBASE_CONFIG = {` at the top and `};` at the end.
- Tap **Commit changes**.

**8. Turn on GitHub Pages**
- In the repository, go to **Settings → Pages**.
- Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to **main**, folder **/ (root)**, then tap **Save**.
- Wait 1–2 minutes and refresh. Your address appears at the top, for example:
  **https://sadat-bd.github.io/money-book/**

---

## Part 3: Allow your address in Firebase

**9. Add your GitHub address to Firebase**
- Back in Firebase, go to **Authentication → Settings → Authorized domains → Add domain**.
- Enter `sadat-bd.github.io`, using **your** username, with no `https://` and no `/money-book`. Tap **Add**.

---

## Part 4: Install on your phone

**10.** Open your address (step 8) in **Chrome**.
**11.** Tap **Continue with Google** and choose your account.
**12.** Tap **⋮ → Install app** (or **Add to Home screen**).

The money book icon is now on your home screen and opens like a normal app.

---

## Good to know

- **Your data** is stored in your Firebase project under your Google account. Only you can read it, because of the rules in step 3.
- **Other devices:** open the same address and sign in with the same Google account. Everything is there.
- **Offline:** you can add entries without internet. They sync when you're back online.
- **Backup:** use **Profile → Download CSV** now and then. It opens in Excel.
- **Free limits:** Firebase's free plan allows tens of thousands of reads and writes per day. A personal money book uses a tiny fraction of that.
- **Is the public GitHub repository safe?** Yes. The settings in `firebase-config.js` are not passwords; they only identify your project. Your entries are protected by Google sign-in and the database rules, and are never stored in GitHub.

## Updating the app later

When I give you a new `index.html`:

1. On GitHub, upload it with **Add file → Upload files**. It replaces the old one.
2. Open `sw.js`, tap ✏️, and change `money-book-v1` to `money-book-v2` (then v3 and so on). Commit.
3. Open the app twice (close it fully in between) to load the new version.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Almost ready — Firebase is not connected yet" | Step 7 wasn't saved, or a quote or comma is missing in `firebase-config.js`. |
| "This website is not allowed yet…" | Do step 9 with your exact `username.github.io`. |
| "Check your Firestore rules" | Repeat the Rules part of step 3 and tap **Publish**. |
| Page shows 404 | Wait a few minutes after step 8, and check that `index.html` is in the top level of the repository, not inside a folder. |
| Sign-in window closes or nothing happens | Allow pop-ups for the site in Chrome (⋮ → Settings → Site settings → Pop-ups), then try again. |
