const durationInput = document.querySelector("#duration");
const saveBtn = document.querySelector("#save");

// 비어 있으면 Number("")가 0이 되므로 범위 검사에서 함께 걸러진다.
function updateSaveButton() {
  saveBtn.disabled = !isValidMinutes(Number(durationInput.value));
}

durationInput.addEventListener("input", updateSaveButton);

saveBtn.addEventListener("click", () => {
  saveMinutes(Number(durationInput.value));
});

durationInput.value = loadMinutes();
updateSaveButton();
