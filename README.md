# Saicharan's Birthday Story

A five-scene birthday surprise made with plain HTML, CSS, and vanilla JavaScript:

1. A cinematic, letter-by-letter “MY BOY” opening
2. A 20-page cinematic photo story with varied, uncropped photo layouts
3. An animated cake with candles to blow out
4. A letter from Akka
5. A confetti-filled birthday wish

The five chapters now have separate visual treatments: the existing burgundy typography opening, a cinematic burgundy memory film, a champagne-lit cake photograph, an ivory letter reveal, and a deep-wine photo finale. Memories-specific styles are scoped to the memories screen and its dynamically created film overlays in `surprise.css`; the homepage's design and interactions remain otherwise intact.

The 20-chapter photo story uses the original photos in `images/`; some photos recur so every memory has its own chapter. Memories now cycle through five cinematic scene treatments, including full-frame, split, overlapping, film-strip, and spotlight compositions. Original images remain contained at their aspect ratio; captions and selected word-by-word reveals stay beside or below the photographs. The optional **Play film** control advances through the chapters, and the full-screen viewer supports previous/next controls and keyboard arrows. The cheerful birthday tune is generated in the browser. Select **Choose music** to pick an audio file from the current device; it starts playing immediately, and the selected filename appears in the header. The YouTube control in the header loads the selected video through the official IFrame Player API only when opened; press its Play button to start it, and use the panel's volume slider. YouTube embeds require an HTTP or HTTPS site, so use localhost for local testing or deploy to GitHub Pages rather than opening the page directly as a `file://` URL. The music sources pause one another to prevent overlapping playback. To include a shared track for everyone, add the audio file to the project and set it as the source on the `<audio id="local-audio">` element in `index.html`.

The birthday-wish scene uses a locally stored cake photograph by Omer Wazir, “Birthday Cake,” from Flickr, licensed under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). The original image is at [Flickr](https://www.flickr.com/photos/22270868@N08/4232029536); it is included as `images/birthday-cake.jpg`.

## Preview

Run the site through the included Vite development server (required for the YouTube embed's HTTP referrer), or publish it to GitHub Pages:

```sh
npm install
npm run dev
```

## Publish with GitHub Pages

1. Create a GitHub repository and upload the project files, including the complete `images` folder.
2. Open **Settings → Pages** in that repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose the publishing branch (usually `main`) and `/(root)`, then save.
4. GitHub Pages will show the public HTTPS address when deployment finishes. It will look like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/` (or `https://YOUR-USERNAME.github.io/` when the repository has that special name).
5. Open that address on a phone to check it, then share it through WhatsApp.

Asset paths are relative, so the site works from the repository subpath and when opened directly from the published URL. Publishing requires a GitHub repository and account access; this workspace is not connected to a hosting account, so it cannot publish the site or generate its live URL itself.

## Personalize

- Replace the photos in `images/`, keeping the filenames or updating the `memories` list near the top of `surprise.js`.
- Edit the 20 captions in that same list.
- Change the greeting and letter in `index.html`.
- Add a shared audio file to the project and set its relative path on the `local-audio` element if you want every visitor to hear that track instead of the generated tune.
- Anyone with the published link can see the photos and letter, so publish only content you are comfortable sharing.
