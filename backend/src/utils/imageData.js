export function isImageData(value) {
  return typeof value === "string" && value.length <= 2800000 &&
    /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}
