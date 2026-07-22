# portfolio-web-hou-modern-template

Personal website template set with a modern, minimal design direction inspired by the spacing, typography restraint, and subtle motion style commonly used on Anthropic/OpenAI properties.

## Files

- `index.html`: default clean warm variant
- `after-hours.html`: full photography page with `film` and `digital`
- `styles.css`: default visual system and responsive layout
- `script.js`: navigation and mini assistant demo logic

## Notes

- The pages reference profile images from your current site:
  - `../portfolio-web-hou/img/better-profile.jpg`
  - `../portfolio-web-hou/img/profile-pic.png`
- Swap those to local files later if you want this template fully standalone.
- `CV` links currently use placeholders (`#`). Replace with your actual CV URL/path.

## Mini assistant integration

`script.js` uses `simulateLocalAnswer()` for a local demo.
Replace it with your own API call (example scaffold is included in comments) to connect your proprietary LLM.
