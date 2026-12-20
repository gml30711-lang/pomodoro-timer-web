const minutesInput = document.getElementById("focus-minutes");
const saveButton = document.getElementById("save");

// 비어 있거나, 1~60 사이의 정수가 아니면 저장할 수 없다.
function updateSaveButton() {
  saveButton.disabled = !isValidMinutes(Number(minutesInput.value));
}

minutesInput.addEventListener("input", updateSaveButton);
saveButton.addEventListener("click", () => {
  saveMinutes(Number(minutesInput.value));
});

minutesInput.value = loadMinutes();
updateSaveButton();
