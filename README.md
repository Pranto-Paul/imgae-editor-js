# Image Editor JS

A lightweight, high-performance client-side image editing web application built with vanilla JavaScript and the HTML5 Canvas API. The application provides real-time, non-destructive image adjustments across 10 filter parameters with instant canvas rendering and client-side PNG export capabilities—requiring zero external build dependencies or backend services.

![Image Editor Preview](./screenshot.png)

---

## Tech Stack

* **HTML5**: Semantic document structure and `<canvas>` 2D raster graphics rendering engine.
* **CSS3 / Vanilla CSS**: Custom properties (CSS variables for centralized theme tokens in `theme.css`), responsive flexbox layout architecture, and cross-browser custom range input styling (`style.css`).
* **JavaScript (ES6+)**: Vanilla DOM manipulation, File API (`URL.createObjectURL`), and HTML5 Canvas 2D Context filter pipeline (`CanvasRenderingContext2D.filter`, `drawImage`, `toDataURL`).
* **Remix Icon (v4.9.0 CDN)**: Vector iconography library for modern UI glyphs and placeholder states.

---

## Features

* **Real-Time Multi-Filter Pipeline**: Apply and dynamically combine 10 parametric image adjustments with 60 FPS visual feedback:
  * **Brightness**: Adjust exposure levels from `0%` to `200%` (Default: `100%`).
  * **Contrast**: Fine-tune dynamic range between shadows and highlights from `0%` to `200%` (Default: `100%`).
  * **Exposure**: Modify overall light level from `0%` to `200%` (Default: `100%`).
  * **Saturation**: Control color intensity and vibrancy from `0%` to `200%` (Default: `100%`).
  * **Hue Rotation**: Rotate color wheel spectrum from `0°` to `360°` (Default: `0°`).
  * **Gaussian Blur**: Apply smoothing and defocus effects from `0px` to `20px` (Default: `0px`).
  * **Grayscale**: Convert image to monochromatic tonal values from `0%` to `100%` (Default: `0%`).
  * **Sepia**: Apply a warm vintage sepia tone from `0%` to `100%` (Default: `0%`).
  * **Opacity**: Adjust image layer transparency from `0%` to `100%` (Default: `100%`).
  * **Invert**: Invert color spectrum from `0%` to `100%` (Default: `0%`).
* **Client-Side File Processing**: Directly loads local images into browser memory via the File API and Object URLs without transmitting data to external servers.
* **Full-Resolution Canvas Rendering**: Dynamically computes and dimensions the canvas to match original image proportions, preserving native image clarity during processing.
* **Lossless PNG Export**: Serializes canvas pixel data to high-quality PNG format via `canvas.toDataURL("image/png")` with automated DOM-triggered downloads.
* **Non-Destructive Editing & State Reset**: Retains original image source buffer in memory while applying filter matrix in real-time, enabling instant resets without reload.
* **Zero Dependencies & Buildless**: Pure web standards implementation requiring no bundlers, package managers, or compilation steps.

---

## Getting Started

### Prerequisites

* Any modern web browser with HTML5 Canvas and ES6 support:
  * Google Chrome 90+
  * Mozilla Firefox 88+
  * Apple Safari 14+
  * Microsoft Edge 90+
* *(Optional)* A local static server (e.g., Python 3, Node.js, or VS Code Live Server).

### Environment Variables

No environment variables or API keys are required. The entire application runs client-side within the browser execution sandbox.

> [!NOTE]
> All image processing, filter calculations, and exports occur locally in-memory on the client machine. No telemetry or image data leaves your browser.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/image-editor-js.git
   ```

2. Navigate to the project directory:
   ```bash
   cd image-editor-js
   ```

> [!IMPORTANT]
> Because this application is built with standard vanilla web technologies, no `npm install` or compilation step is required. The source code is ready to run immediately.

---

## Usage

### Running the Application

You can launch the editor by serving the project files with any static HTTP server or by opening `index.html` directly in your browser:

#### Option 1: Using Python (Recommended)
```bash
# Python 3
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

#### Option 2: Using Node.js
```bash
# Using npx serve
npx serve .

# Or using http-server
npx http-server . -p 8000
```

#### Option 3: Direct Browser Launch
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

---

### Step-by-Step Workflow

```text
[ Choose Image ] ──▶ [ Real-Time Filter Adjustment ] ──▶ [ Download PNG ]
        │                            │                           │
        ▼                            ▼                           ▼
 File API / ObjectURL        Canvas 2D Context           Lossless Data URL
 (Loads to memory)         (filter string + drawImage)    (Auto-saved locally)
```

1. **Load an Image**:
   * Click **Choose Image** and select any supported raster image format (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`).
   * The image is loaded into memory via `URL.createObjectURL(file)`, sizing the `<canvas>` to the source image's exact dimensions.

2. **Apply Filter Adjustments**:
   * Drag any of the 10 range sliders in the **Filters** sidebar.
   * Filter values update dynamically and composite onto the canvas rendering context:
     ```javascript
     const filterString = `
       brightness(${filters.brightness.value}%)
       contrast(${filters.contrast.value}%)
       saturate(${filters.saturation.value}%)
       hue-rotate(${filters.hueRotation.value}deg)
       blur(${filters.blur.value}px)
       grayscale(${filters.grayscale.value}%)
       sepia(${filters.sepia.value}%)
       opacity(${filters.opacity.value}%)
       invert(${filters.invert.value}%)
     `.trim();

     canvasCtx.filter = filterString;
     canvasCtx.drawImage(img, 0, 0);
     ```

3. **Export Edited Image**:
   * Click **Download** to trigger `canvas.toDataURL("image/png")`.
   * A dynamic anchor element triggers an instant download of `edited-image.png`.

4. **Reset State**:
   * Click **Reset** to clear the canvas buffer and reset the workspace to its default placeholder state.
