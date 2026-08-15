const filtersContainer = document.querySelector(".filters");
const imageCanvas = document.getElementById("image-canvas");
const imageInput = document.getElementById("image-input");
const imagePlaceholder = document.querySelector(".placeholder");
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.getElementById("reset-btn");
const downloadButton = document.getElementById("download-btn");

const filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};
let file = null;
let img = null;

function createFilters(name, units = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");
  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  const p = document.createElement("p");
  p.innerText = name.charAt(0).toUpperCase() + name.slice(1);

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (e) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}

Object.keys(filters).forEach((filterName) => {
  const currObj = filters[filterName];
  const filterElem = createFilters(
    filterName,
    currObj.unit,
    currObj.value,
    currObj.min,
    currObj.max,
  );
  filtersContainer.appendChild(filterElem);
});

imageInput.addEventListener("change", (e) => {
  file = e.target.files[0];
  imagePlaceholder.style.display = "none";
  imageCanvas.classList.remove("hide");

  img = new Image();
  img.src = URL.createObjectURL(file);
  img.onload = () => {
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

resetButton.addEventListener("click", (e) => {
  if (file) {
    imagePlaceholder.style.display = "flex";
    imageCanvas.classList.add("hide");
    file = null;
    img = null;
  }
});

downloadButton.addEventListener("click", (e) => {
  if (!img) return;
  const dataURL = imageCanvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataURL;
  link.download = "edited-image.png";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

function applyFilters() {
  const filterString = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturation.value}%)
    hue-rotate(${filters.hueRotation.value}deg)
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
  `.trim();

  canvasCtx.filter = filterString;
  canvasCtx.drawImage(img, 0, 0);
}
