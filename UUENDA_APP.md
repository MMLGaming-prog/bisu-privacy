# Bisu veebiversiooni uuendamine (kaust app/)
1. bisu-app: ajutiselt app.json -> expo.experiments.baseUrl = "/bisu-privacy/app"
2. `npx expo export -p web --output-dir web-dist` (EXPO_PUBLIC_SUPABASE_URL/ANON_KEY, EXPO_PUBLIC_GOOGLE_SIGNIN=0)
3. Asenda app/ kaust, aga hoia alles: manifest.json, icon-*.png
4. index.html <head>-i: noindex, manifest, apple-mobile-web-app-* sildid, apple-touch-icon (vt praegust app/index.html)
5. Kopeeri app/index.html -> 404.html (hoidla juurde), et avakuvalt avamine ja alamlehed töötaks
