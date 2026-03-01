const imagePaths = import.meta.glob("/src/assets/*.png", {
  eager: true,
  import: "default",
});

// converts the object into an array with `{ name, src }`
const ImagesArray = Object.entries(imagePaths).map(([path, src]) => ({
  name: path.split("/").pop().replace(".png", ""), // extracts name without extension
  src,
}));

const getImageByName = (name) => {
  const imageObj = ImagesArray.find((img) => img.name === name);
  return imageObj ? imageObj.src : null;
};

const allIcons = {};
[
  ["01d", "01n", "clear"],
  ["02d", "02n", "cloud"],
  ["03d", "03n", "cloud"],
  ["04d", "04n", "drizzle"],
  ["09d", "09n", "rain"],
  ["10d", "10n", "rain"],
  ["13d", "13n", "snow"],
].forEach(([key1, key2, image]) => {
  allIcons[key1] = getImageByName(image);
  allIcons[key2] = getImageByName(image);
});

export { allIcons, getImageByName };
