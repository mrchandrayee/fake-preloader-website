# Fake Pre-loader to Website

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/fake-preloader-website/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 9.6-second screen recording titled **Adding Fake Pre-loader to Website**.

## What the video shows

- Dark tutorial canvas with HTML, CSS and JS source cards.
- A white full-screen loading overlay over a website preview.
- A small circular spinner in the middle of the white overlay.
- The underlying website becomes visible after about 2.5 seconds.
- The visible code uses `.loader_bg`, `.loader`, and a `setTimeout` call.

## Readable code transcribed from the video

### HTML
```html
<div class="loader_bg">
  <div class="loader"></div>
</div>
```

### CSS — visible declarations
```css
.loader_bg {
  position: fixed;
  z-index: 999999;
  background: #fff;
  width: 100%;
  height: 100%;
}

.loader {
  border: 0 solid transparent;
  border-radius: 50%;
  width: 250px;
  height: 250px;
  margin: 50px;
  position: absolute;
  top: calc(50vh - 75px);
  left: calc(50vw - 75px);
}
```

### JavaScript — visible logic
```js
setTimeout(function () {
  $(".loader_bg").fadeToggle();
}, 2500);
```

The short recording does not clearly show the loader's complete border animation rules or all website markup. The supplied project uses a small CSS spinner and a vanilla JavaScript fade transition, so it works without jQuery.

## Features implemented

- Fixed full-viewport white pre-loader overlay.
- Centered animated circular spinner.
- Overlay fades out after 2.5 seconds.
- Website content is present underneath the overlay.
- Replay pre-loader button for testing.
- Responsive sample website.
- No external dependencies or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
fake-preloader-website/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The visible HTML/CSS/JS fragments were transcribed from the video. The exact original loader animation and website source are not fully visible; the remaining code is a functional reconstruction. The tutorial's jQuery `fadeToggle()` behavior is recreated with vanilla JavaScript and CSS transitions.
