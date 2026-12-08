# Contextual tutor and variants

Open Ask My Journey, select which context to share and choose one hint, an explanation or a generated variant. Save a useful reply to Notes.

## Implementation

Local passage retrieval supplies excerpts. The main process streams Ollama tokens and the renderer stores the transcript. Variants stay in the conversation, separate from the official catalog. [Request and response details](../llm.md)

[study-assistant.js](../../src/renderer/study-assistant.js) · [study-studio.js](../../src/renderer/study-studio.js)

## Desktop output

![tutor view in My Journey](../images/tutor.png)

[Function reference](../reference/README.md) · [All features](README.md)
