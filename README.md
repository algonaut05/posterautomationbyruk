# Poster Foundry

Poster Foundry is a static frontend for an n8n poster-prompt workflow.

## Run it

Open `index.html` directly in a browser, or serve this folder with any static file server. The default webhook URL is:

```text
http://localhost:5678/webhook/poster-prompt
```

The URL can also be changed under **Connection settings** in the app.

## n8n workflow

1. Add a **Webhook** node with `POST` and the path `poster-prompt`.
2. Pass the webhook body into your **HTTP Request** node or AI generation node. The JSON body contains `person_name`, `description`, `color_palette`, `international_leader`, and `selected_layout_name`.
3. Add **Respond to Webhook** after the generation step and return JSON with a `prompt` property:

```json
{
  "prompt": "Your generated poster direction here"
}
```

Make sure the Webhook node's response mode is **Using Respond to Webhook node**. A successful HTTP status with an empty response will not display a prompt in the website.

4. For a browser running on another origin, allow that origin in n8n's CORS configuration. For local testing, the browser may report a CORS error until this is enabled.

The frontend also accepts `poster_prompt`, `generated_prompt`, `text`, or `output.prompt` response fields.