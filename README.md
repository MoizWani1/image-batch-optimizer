# PixelPress / Image Batch Optimizer

A focused, local-first utility to resize and compress images in bulk. Smaller files make websites lighter, fit attachment limits, and reduce bandwidth, without requiring a potentially sensitive upload to a third-party service.

## Features

- Select multiple JPEG, PNG, WebP, GIF and BMP files, or drag and drop them in one go.
- Resize within max width/height bounds without distorting the aspect ratio. Optionally upscale.
- Select JPEG, PNG or WebP output; adjust lossy quality; flatten JPEG transparency to white.
- Compare original and output sizes, see net reduction, and save individual files or a ZIP archive.
- Optional “keep original” mode when re-encoding is larger and format/dimensions are unchanged.
- Per-file errors, progress feedback, cancellation between images. No external APIs, trackers or dependencies.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ or open the published project on GitHub Pages.

## Test

```sh
node --test tests/optimizer.test.js
```

Tests cover proportion-preserving resize, upscaling, safe filenames, unique output names, ZIP structure and CRC-32 checksums.

## Privacy and limits

All processing happens with browser Canvas. No image or image metadata is sent anywhere by this app. Re-encoded files have fresh browser-generated metadata; when the original is deliberately kept, its metadata is kept as well. Animated images are handled as a still image rather than preserving animation. The exact file size is browser-encoder and content dependent. PNG is lossless and ignores the quality slider. 30 files, 25 MB each, 150 MB batch, 50 MP source, 16 MP output limit for memory protection. Modern browsers with Canvas encoders are required; unsupported encoders produce a clear error.

## Source notes

- [MDN image file type and format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) — format and browser support considerations.
- [web.dev image performance guidance](https://web.dev/learn/performance/image-performance) — why appropriate image sizing and format matter.
- [MDN canvas toBlob](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob) — client-side encoding.

Original dependency-free HTML/CSS/JS application, MIT licensed. The Uiverse UI element is credited in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Live application

[Open the web app](https://moizwani1.github.io/image-batch-optimizer/).

## Interface preview

![Desktop application preview](screenshots/desktop.png)
