# Modelos LLM — KP Auditor

Registro de qué modelo usa el agente hoy y candidatos para upgrades futuros.  
Los IDs enrutan por [Vercel AI Gateway](https://vercel.com/ai-gateway/models) salvo que indiquemos otro proveedor.

## Modelo activo (MVP)

| Campo | Valor |
|-------|-------|
| **Proyecto** | kp-auditor v1.0.0 |
| **Modelo** | Qwen3 Coder |
| **Gateway ID** | `alibaba/qwen3-coder` |
| **Config** | `agent/agent.ts` |
| **Tier AI Gateway** | Free tier |
| **Desde** | 2026-06-26 |

### Por qué este modelo (ahora)

- **DeepSeek V4 Flash** (`deepseek/deepseek-v4-flash`) devuelve **403** en cuentas con solo créditos gratuitos de Vercel.
- **Qwen3 Coder** está orientado a código y agentes (lectura de archivos, tools, diffs) — encaja con KP Auditor.
- Disponible en el [filtro free tier](https://vercel.com/ai-gateway/models?freeTier=true) de AI Gateway (verificar en tu cuenta; la lista puede cambiar).

### Objetivo original (cuando haya créditos de pago)

| Modelo | Gateway ID | Notas |
|--------|------------|-------|
| DeepSeek V4 Flash | `deepseek/deepseek-v4-flash` | Preferido por coste/rendimiento en código |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro` | Más profundidad en cadenas de explotación |

---

## Tier gratuito vs. de pago (AI Gateway)

Vercel **no incluye todos los modelos** en el tier gratuito. Si ves:

```text
Free tier users do not have access to this model
```

Opciones:

1. **Cambiar** a un modelo del [catálogo free tier](https://vercel.com/ai-gateway/models?freeTier=true).
2. **Comprar créditos** en [Vercel AI → Top up](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%3Fmodal%3Dtop-up) y volver a DeepSeek.
3. **Proveedor directo** (fuera de Gateway): API key de [DeepSeek](https://platform.deepseek.com/) u otro — requiere configurar el SDK del proveedor en `agent.ts`.

---

## Candidatos de upgrade (con créditos de pago)

### Tier 1 — Siguiente paso natural

| Modelo | Gateway ID | Cuándo usarlo |
|--------|------------|---------------|
| DeepSeek V4 Flash | `deepseek/deepseek-v4-flash` | MVP barato con créditos pagos |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro` | Auditorías más profundas |
| Qwen3.7 Plus | `alibaba/qwen3.7-plus` | Contextos largos, análisis denso |

### Tier 2 — Pre-producción crítica

| Modelo | Gateway ID | Cuándo usarlo |
|--------|------------|---------------|
| Qwen3.7 Max | `alibaba/qwen3.7-max` | Monorepos grandes |
| Claude Sonnet 4.6 | `anthropic/claude-sonnet-4.6` | Reportes para stakeholders |
| GPT-5.4 Mini | `openai/gpt-5.4-mini` | Tool-use estructurado |

### Tier 3 — Excepcional

| Modelo | Gateway ID | Notas |
|--------|------------|-------|
| Claude Opus 4.8 | `anthropic/claude-opus-4.8` | Forense / incidentes |
| GPT-5.4 | `openai/gpt-5.4` | Release mayor |

---

## Alternativas free tier (si Qwen3 Coder falla)

Probar en este orden (reiniciar `pnpm dev` tras cada cambio):

| Modelo | Gateway ID | Notas |
|--------|------------|-------|
| Qwen 3.5 Flash | `alibaba/qwen3.5-flash` | Rápido, multimodal |
| Gemini 3.1 Flash Lite | `google/gemini-3.1-flash-lite` | Muy barato |
| Gemini 2.5 Flash Lite | `google/gemini-2.5-flash-lite` | Fallback Google |
| Llama 3.3 70B | `meta/llama-3.3-70b` | Open-weight generalista |

---

## Cómo cambiar el modelo

1. Edita `agent/agent.ts`:

```ts
export default defineAgent({
  model: "alibaba/qwen3-coder",
});
```

2. Reinicia el dev server (`Ctrl+C` → `pnpm dev`).
3. Actualiza la tabla **Modelo activo** y el **Historial** en este documento.

`reasoning` solo añadirlo en modelos que lo soporten (p. ej. algunos OpenAI/DeepSeek pagos).

---

## Historial de cambios

| Fecha | Modelo | Motivo |
|-------|--------|--------|
| 2026-06-26 | `deepseek/deepseek-v4-flash` | Elección inicial MVP — **bloqueado en free tier** |
| 2026-06-26 | `alibaba/qwen3-coder` | Free tier + especializado en código |

---

## Referencias

- [Modelos free tier](https://vercel.com/ai-gateway/models?freeTier=true)
- [Pricing AI Gateway](https://vercel.com/docs/ai-gateway/pricing)
- [Config del agente](../agent/agent.ts)
- [Credenciales](../.env.example)
