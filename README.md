# דבר

A small web app for learning modern, conversational Hebrew. No server, no accounts, no build step.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Unzip this project. Choose **Add file > Upload files** and upload everything inside the folder, keeping the `audio` and `scripts` folders.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/YOUR-REPO/`.

## Conversations

`chat.js` holds the profile, the practice conversations and the leaderboard. The other people are made up in the browser, and the profile is saved only on the learner's device.

## Add lessons

All content is in `course.js`. The app splits each lesson into small steps on its own, and sections appear in the order listed. Copy a lesson, give it a new `id`, and change the words:

- `he`: Hebrew with vowel dots. The app hides the dots if the learner turns them off.
- `tr`: pronunciation in English letters.
- `en`: meaning. Say who is speaking or being spoken to when the form depends on it.
- `alt`: other correct word orders for a sentence.

Set `"open": true` on a line to unlock all its stops at once, as `From my lessons` does.

Keep the text between the outer braces valid JSON (double quotes, no trailing commas), because the audio script reads it too.
Do not change the `id` of a lesson people have finished, or they lose that stop.

## Add a voice

Without audio files, the app uses the Hebrew voice on the learner's device, if there is one. To give everyone the same voice, record the course once with Google's Chirp 3 HD voice "Kore":

    export GOOGLE_TTS_KEY=your-key
    python3 scripts/make_audio.py

Then upload the `audio` folder. Never commit the key.

## Good to know

- Progress is saved in the learner's browser and does not sync between devices.
- Have a fluent Hebrew speaker check the lessons and recordings before you share the site.

Code and lessons: MIT licence. Font: Rubik, loaded from Google Fonts (SIL Open Font License).
