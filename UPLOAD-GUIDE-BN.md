# ChatReverse — সম্পূর্ণ Website Repository Update

এই ZIP-এ একই GitHub Pages repository-তে দুটি Website চালানোর জন্য root website এবং `/portal/` website-এর ফাইল আছে।

## URL
- পুরোনো / Classic: https://goodtobeannonymous.github.io/ChatReverse/
- নতুন Portal: https://goodtobeannonymous.github.io/ChatReverse/portal/

## Upload করার আগে
1. GitHub repository-র বর্তমান `main` branch-এর একটি backup নাও অথবা `website-refresh` নামে branch তৈরি করো।
2. ZIP extract করো।
3. Extract করা folder-এর ভেতরের সব ফাইল ও folder repository root-এ upload করো; ZIP file-টি নিজে upload করবে না।
4. একই নামের website files replace করো।
5. GitHub-এ আগে থেকে থাকা `assets/screenshots/` folder এবং এর ২৩টি আসল app screenshot delete করবে না। এই folder-টি বর্তমান repository-তেই আছে; GitHub-এ শুধু নতুন files upload করলে এটি অক্ষত থাকবে।
6. `website/` এবং `releases/`-এর মতো existing অতিরিক্ত folder delete করবে না।
7. Commit করো। Pages source আগের মতো `main` / root রাখবে।

## এই প্যাকেজে ঠিক করা হয়েছে
- Portal homepage filename `portal/index.html` (lowercase)
- Portal icon ও favicon local asset paths
- Lite 2.2.4, Standard 2.3.0, Pro 2.4.3-এর release tag / APK download URL
- Root ও Portal-এর মধ্যে navigation
- Portal-এ real app screenshot gallery (existing `assets/screenshots/` paths)
- Responsive screenshot gallery এবং reduced-motion support
- Zobayer Hasan-এর Facebook, Instagram ও GitHub links

## Upload-এর পর পরীক্ষা
- Classic: https://goodtobeannonymous.github.io/ChatReverse/
- Portal: https://goodtobeannonymous.github.io/ChatReverse/portal/
- তিনটি edition-এর APK download button এবং release notes
- Mobile menu, screenshot gallery এবং দুই Website-এর switching links

## গুরুত্বপূর্ণ
এটি GitHub Pages-এর Website deployment package, Android Studio / APK source project নয়। ZIP-এর screenshot image binaries পুনরায় রাখা হয়নি, কারণ সেগুলো তোমার বর্তমান GitHub repository-তে আগে থেকেই আছে। Existing repository-তে upload করো; repository মুছে নতুন করে তৈরি কোরো না।


## Footer-to-Portal transition update
পুরোনো Website-এর Footer-এর আগে একটি responsive Portal transition panel যোগ করা হয়েছে। আলাদা কালো strip-এর plain link ব্যবহার না করে একই dark footer palette-এ blended CTA দেখাবে। Reduced-motion preference-ও মানা হয়।
