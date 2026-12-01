# LMF

LMF (Lift · Move · Flow) training log: weights, cardio, mixed, circuits, Hyrox and yoga. *Lift · Move · Flow.*

Live at **https://peshnz.github.io/banked/** — open it on your phone and use "Add to Home screen" to install it.

- Works offline after the first visit.
- Updates itself: every time it's opened it checks for a newer version and reloads (or shows "tap to refresh" if you're mid-workout).
- Your workouts are saved in your own browser on your device. Updates never touch them. Use **Settings → Backup** to move them to another phone.

## Releasing an update
1. Edit `index.html`.
2. Run `python3 tools/release.py` to stamp a new version.
3. Commit and push to `main`. GitHub Pages publishes it within a minute or two.
