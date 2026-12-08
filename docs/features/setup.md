# Ollama setup and solution drafting

Choose a model in Settings or on a solution page. Expand setup to see estimated fit and download options. Generate a draft after supplying a statement.

## Implementation

Hardware inspection reads RAM, free space and available NVIDIA memory. Model discovery uses the loopback tags endpoint. Valid three-method drafts are cached by URL. [Service contracts](../llm.md)

[model-picker.js](../../src/renderer/model-picker.js) · [solution-page.js](../../src/renderer/solution-page.js)

## Desktop output

![models view in My Journey](../images/models.png)

[Function reference](../reference/README.md) · [All features](README.md)
