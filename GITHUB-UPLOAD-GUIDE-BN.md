# ChatReverse-এর দুইটি ওয়েবসাইট একই Repository-তে চালানোর নিয়ম

## চূড়ান্ত URL

- পুরোনো ওয়েবসাইট: `https://goodtobeannonymous.github.io/ChatReverse/`
- নতুন Portal: `https://goodtobeannonymous.github.io/ChatReverse/portal/`

একটি repository, একটি GitHub Pages deployment—দুটি আলাদা website path। আলাদা repository বা আলাদা Pages project লাগবে না।

## Upload করার আগে

1. GitHub-এ `goodtobeannonymous/ChatReverse` repository খোলো।
2. আগে পুরো repository-র backup ZIP ডাউনলোড করে রাখো।
3. চাইলে `dual-website-update` নামে নতুন branch বানিয়ে সেখানে প্রথমে update করো।
4. এই ZIP extract করো। ZIP-এর ভেতরের ফাইলগুলোই upload করবে; ZIP ফাইলটিকে repository-তে website হিসেবে upload করবে না।

## কোন ফাইল কোথায় থাকবে

- ZIP-এর `index.html`, `styles.css`, `app.js` আগের ওয়েবসাইটের root-এ থাকবে।
- ZIP-এর `portal` folder-টি সম্পূর্ণ root-এ upload করবে। `portal/portal/index.html` যেন না হয়। সঠিক path হবে `portal/index.html`।
- `.github/workflows/` folder-টি আগের মতো root-এ থাকবে।
- `assets/`-এর app icon, favicon ও release manifest থাকবে।

**সবচেয়ে জরুরি:** তোমার বর্তমান GitHub repository-তে থাকা `assets/screenshots/` folder ডিলিট বা replace করবে না। দেওয়া source ZIP-এ ওই folder ছিল না, কিন্তু পুরোনো website-এর HTML ওই screenshot-গুলো ব্যবহার করে। Upload-এর সময় existing screenshot folder অক্ষত রাখবে।

## GitHub website দিয়ে upload

1. Repository → `Add file` → `Upload files` চাপো।
2. Extract করা package-এর root-এর সব ফাইল ও folder upload করো—বিশেষ করে `portal`, `.github`, `assets`, `index.html`, `styles.css`, `app.js`।
3. `assets/screenshots/`-এর পুরোনো ফাইলগুলো untouched রাখো।
4. Commit message দাও: `Add new ChatReverse portal and dual-site navigation`।
5. প্রথমে branch-এ commit করলে পরীক্ষা করে পরে `main`-এ merge করো।
6. Settings → Pages-এ গিয়ে নিশ্চিত হও আগের মতো `main` branch এবং `/ (root)` থেকেই deploy হচ্ছে। নতুন কোনো Pages workflow তৈরি করার দরকার নেই।

## Deploy হওয়ার পরে পরীক্ষা

1. পুরোনো URL খুলে header-এ `New portal` link দেখো।
2. নতুন URL খুলে header/footer-এ `Classic website` link দেখো।
3. Lite, Standard, Pro download link-গুলো release manifest থেকে যাচাই হয়ে সক্রিয় হচ্ছে কি না দেখো।
4. Android Chrome-এ menu, page scrolling, footer এবং button পরীক্ষা করো।
5. GitHub Actions-এ release metadata workflow fail করছে কি না দেখো।

## Version ও APK

এই package-এ তোমার দেওয়া source ZIP-এর cached release manifest রাখা হয়েছে: Lite `2.2.4`, Standard `2.3.0`, Pro `2.4.3`। যদি GitHub-এ এর চেয়ে নতুন release থাকে, `assets/release-manifest.json` আপডেট করবে।

## Screenshot বিষয়ে

তুমি যে ৭টি ছবি পাঠিয়েছ সেগুলো Al-Istiqamah website-এর design reference। সেগুলো ChatReverse app-এর screenshot নয়, তাই app screenshot হিসেবে দেখানো হয়নি। নতুন Portal-এ আপাতত CSS দিয়ে তৈরি app-interface illustration আছে। আসল ChatReverse screenshot দিলে পরে gallery যোগ করা যাবে।
