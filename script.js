function upDate(previewPic) {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
  displayBox.textContent = previewPic.alt;
}

function unDo() {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.textContent = "Hover over an image or use the Tab key to focus and display it here.";
}

function addTabFocus() {
  console.log("addTabFocus triggered on page load");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
