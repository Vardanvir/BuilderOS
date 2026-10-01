# AI Gateway

The Gateway provides unified communication and abstraction over external LLM providers.
It manages model routing, rate limiting, token budgets, retries, and fallback mechanisms.
By isolating provider-specific SDKs and protocols, the Gateway presents a consistent interface to the rest of BuilderOS.
Future providers (e.g. Gemini, OpenAI, Anthropic, local models) will plug into this layer.
