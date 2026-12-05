const code = document.querySelector(".code");
const btn = document.querySelector(".btn");
const clrBox = document.querySelector(".color-box");
const copiedMsg = document.querySelector(".inner-text");
const spaceToast = document.querySelector(".space-toast");

function updateUi(){
  if (window.innerWidth > 1048) {
    copiedMsg.innerText = "Click c to copy code";
  } else {
    copiedMsg.innerText = "Click to copy code";
  }
}

window.addEventListener("resize", updateUi); 

function generateRandomColor() {
  let r = randNo();
  let g = randNo();
  let b = randNo();
  currentRGB = `rgb(${r}, ${g}, ${b})`;
  code.innerText = currentRGB.toUpperCase();
  clrBox.style.backgroundColor = currentRGB;
};

document.addEventListener("DOMContentLoaded", () => {
  if (btn) {
    btn.click();
    updateUi();
  }
});

btn.addEventListener("click", () => {
  generateRandomColor();
});

window.addEventListener("keydown", async (e) => {
  if (e.key === ' '){
    generateRandomColor();
    spaceToast.style.opacity = "0";
    spaceToast.style.pointerEvents = "none";
    spaceToast.style.userSelect = "none";
  }
  if (e.key === 'c'){ 
    copyCode(); 
    copySuccessMsg();}
});

function randNo() {
  return Math.floor(Math.random() * (256));
}

function copyCode() {
  navigator.clipboard.writeText(currentRGB)
    .then(() => {
      copySuccessMsg();
    })
    .catch((err) => {
      console.error('Failed to copy: ', err);
    });
}

clrBox.addEventListener('click', async () => {
  if (!currentRGB) return;
  copyCode();
});

function copySuccessMsg() {
  copiedMsg.innerText = "Copied Successfully!";
  setTimeout(() => {
    if (window.innerWidth > 1048) copiedMsg.innerText = "Click c to copy code";
    else copiedMsg.innerText = "Click to Copy Code";
  }, 1000);
}
