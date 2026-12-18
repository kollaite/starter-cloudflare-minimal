const button = document.querySelector("#call");
const result = document.querySelector("#result");

button.addEventListener("click", async () => {
  button.disabled = true;
  try {
    const response = await fetch("/api/hello");
    if (!response.ok) throw new Error(`The API answered ${response.status}`);
    result.textContent = JSON.stringify(await response.json(), null, 2);
  } catch (error) {
    result.textContent = error.message;
  }
  result.hidden = false;
  button.disabled = false;
});
