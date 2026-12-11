# "Can I be your boyfriend?" — Romantic Proposal Website

A cute, stylish, and editorial interactive website crafted to ask her to be your girlfriend.

## Features Included
1. **Front Page Question**:
   - Clean, romantic hero card asking: **"Can I be your boyfriend?"**
   - **"Yes"** and **"No"** interactive buttons.
   - If she clicks **"No"**: Displays the playful response: **`"hmm omo nawa oo"`** with a gentle "Let's rethink this" prompt, while subtly enlarging the Yes button.
2. **When she clicks "Yes"**:
   - Celebratory confetti & champagne particle explosion.
   - Seamless, animated transition into the second chapter (the celebration & story page).
3. **The Celebration & Story Page**:
   - **Photo Timeline**: Two polaroid-style photo frames with realistic washi-tape accents ("The Both of Us" and "My Favorite Picture of You").
   - **“My Favorite Things About You”**: 6 sincere, numbered cards celebrating her small habits, laugh, and qualities.
   - **Playlist**: Custom vinyl record player that plays the actual love songs from Gabzy and Fireboy DML! Includes real audio streaming, seeking, spinning vinyl animation, track switching, and support for dropping local full-length MP3 files into the `audio/` folder.
   - **Special Memories**: Keepsake memory cards (late-night conversations, the night at trade fair, and night walks).
   - **A Tiny “Reasons I Smile” List**: Minimalist quote cards of things she's said and small gestures.
   - **A Note From You**: Stationery love letter styling with vintage envelope wax-seal emblem.
   - **A Favorite Date Idea**: Golden ticket / boarding-pass styled invitation with date details and an interactive "Yes, let's go!" confirmation button.
4. **Built-in Photo Customizer**:
   - Click **"Change Photos"** in the top navigation or click on any polaroid photo to upload her real pictures directly from your phone or laptop.
   - Alternatively, drop her image files into the `images/` folder.

---

## Quick Start (How to View)

### Option 1: Double-click to open
Simply open `index.html` in your browser (Safari, Chrome, Edge, Firefox).

### Option 2: Run a local test server
In your terminal:
```bash
cd /Users/mac/.gemini/antigravity/scratch/girlfriend-proposal
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

---

## How to Add Her Pictures

### Method A (Easiest — In the browser):
1. Open the site in your browser.
2. Click **"Yes"** to get to the story page.
3. Click the **"Change Photos"** button in the top navigation bar (or click on any photo card).
4. Tap **"Upload Picture"** for any moment to pick a photo from your phone or computer.
5. The photos are instantly loaded and saved in your browser!

### Method B (Code / File based):
1. Copy her pictures into the `images/` folder (e.g. `images/first-date.jpg`, `images/smile.jpg`, etc.).
2. Open [config.js](file:///Users/mac/.gemini/antigravity/scratch/girlfriend-proposal/config.js) in your editor.
3. Update the `timeline` array with your filenames:
```javascript
timeline: [
  {
    id: "photo-1",
    image: "images/first-date.jpg",
    date: "The Day We Met",
    caption: "The moment that changed everything.",
    tag: "Beginning"
  },
  ...
]
```

---

## How to Customize Texts, Memories & Notes
All texts, songs, inside jokes, and date plans can be edited in one single clean file:
👉 [config.js](file:///Users/mac/.gemini/antigravity/scratch/girlfriend-proposal/config.js)

You can customize:
- Her name and your name
- The favorite things list
- The playlist songs, artists, and personal notes
- The inside jokes and memories
- The reasons I smile quotes
- The love letter paragraphs and sign-off
- The date location, description, and time

---

## How to Send it to Her Phone (Free Hosting)
To give her a live link on WhatsApp, iMessage, or Instagram:
1. **Netlify Drop (Takes 30 seconds)**:
   - Go to [netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop this entire `girlfriend-proposal` folder onto the page.
   - It will give you a live free URL (e.g. `https://for-my-girl.netlify.app`).
2. **GitHub Pages / Vercel**:
   - Push this folder to a GitHub repository and enable GitHub Pages under repository settings.
