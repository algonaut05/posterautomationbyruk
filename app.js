const form = document.querySelector("#posterForm");
const submitButton = document.querySelector("#submitButton");
const submitLabel = document.querySelector("#submitLabel");
const formError = document.querySelector("#formError");
const resultPlaceholder = document.querySelector("#resultPlaceholder");
const resultContent = document.querySelector("#resultContent");
const resultStatus = document.querySelector("#resultStatus");
const promptCopy = document.querySelector("#promptCopy");
const copyButton = document.querySelector("#copyButton");
const responseTime = document.querySelector("#responseTime");

function getPrompt(response) {
  const data = Array.isArray(response) ? response[0] : response;
  return data?.prompt || data?.poster_prompt || data?.generated_prompt || data?.text || data?.output?.prompt || (typeof data === "string" ? data : null);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  const webhookUrl = document.querySelector("#webhookUrl").value.trim();
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  delete payload.webhookUrl;
  submitButton.disabled = true;
  submitLabel.textContent = "Building your direction...";
  resultStatus.textContent = "Thinking in images";
  const startedAt = performance.now();
  try {
    const response = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`n8n returned ${response.status}`);
    const rawResponse = await response.text();
    let data = rawResponse;
    if (rawResponse.trim()) {
      try {
        data = JSON.parse(rawResponse);
      } catch {
        data = rawResponse;
      }
    }
    const prompt = getPrompt(data);
    if (!prompt) throw new Error("n8n returned no prompt. Add a Respond to Webhook node that returns JSON with a prompt field.");
    promptCopy.textContent = prompt;
    resultPlaceholder.hidden = true;
    resultContent.hidden = false;
    resultStatus.textContent = "Direction generated";
    responseTime.textContent = `${Math.round(performance.now() - startedAt)} ms`;
  } catch (error) {
    resultStatus.textContent = "Connection needs attention";
    formError.textContent = `${error.message}. Check the webhook URL and n8n CORS settings.`;
    formError.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = "Generate poster prompt";
  }
});

copyButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(promptCopy.textContent);
  copyButton.querySelector("span").textContent = "Copied to clipboard";
  setTimeout(() => { copyButton.querySelector("span").textContent = "Copy prompt"; }, 1800);
});