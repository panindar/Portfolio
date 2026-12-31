// Mobile menu
const menuButton = document.getElementById("menu-button");
const menu = document.querySelector("nav");

function setMenu(isOpen) {
  menu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

menu.addEventListener("click", () => setMenu(false));

// Copy buttons

// Fallback for places that block the clipboard API
function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus({ preventScroll: true });
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }

  textarea.remove();
  return copied;
}

function showCopied(button) {
  button.textContent = "Copied";
  setTimeout(() => (button.textContent = "Copy"), 2000);
}

// If copying fails, select the text so it can be copied by hand
function showCopyError(button) {
  getSelection().selectAllChildren(button.previousElementSibling);
  document.getElementById("copy-message").textContent =
    "Copy is blocked here. Press and hold the selected text to copy it.";
}

async function copyText(button) {
  const text = button.dataset.copy;

  if (copyWithTextarea(text)) {
    showCopied(button);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showCopied(button);
  } catch (error) {
    showCopyError(button);
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => copyText(button));
});
