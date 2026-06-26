# KP Auditor MVP

Agente de IA que audita e intenta hackear tu código en busca de vulnerabilidades y te avisa antes de que lleguen a producción.

Construido con [Eve](https://eve.dev). Actúa como la mano derecha del Team Leader: revisa PRs, audita ramas nuevas y valida deploys hacia `main`.

## Modelo LLM (MVP)

| Modelo | ID en Eve | Tier | Notas |
|--------|-----------|------|-------|
| **Qwen3 Coder** (activo) | `alibaba/qwen3-coder` | Free tier | Especializado en código; auditoría de PRs |
| DeepSeek V4 Flash | `deepseek/deepseek-v4-flash` | Pago | Objetivo cuando compres créditos Gateway |
| Qwen 3.5 Flash | `alibaba/qwen3.5-flash` | Free tier | Alternativa si Coder no responde |

Detalle completo, free tier y upgrades: [`docs/models.md`](docs/models.md).

## Requisitos

- Node.js 24+
- pnpm (recomendado) o npm
- `AI_GATEWAY_API_KEY` de Vercel

## Setup local

```bash
cp .env.example .env
# Edita .env y pega tu AI_GATEWAY_API_KEY

pnpm install
pnpm dev          # REPL interactivo + servidor
# o sin UI:
pnpm exec eve dev --no-ui
```

Servidor por defecto: `http://127.0.0.1:2000/`

## Probar por HTTP

```bash
curl -X POST http://127.0.0.1:2000/eve/v1/session \
  -H "content-type: application/json" \
  -d "{\"message\":\"Audita este diff: [pega diff aquí]\"}"
```

## GitHub (próximo paso)

El canal `agent/channels/github.ts` está preparado para:

- Auditar PRs al abrirse o actualizarse (`opened`, `synchronize`)
- Revisar merges a `main`
- Reaccionar a CI fallido en PRs

Configura una GitHub App y las variables en `.env`. Webhook URL: `https://<tu-deploy>/eve/v1/github`.

## Estructura

```
agent/
├── agent.ts              # modelo y config runtime
├── instructions.md       # identidad y reglas del auditor
├── skills/
│   └── security_audit.md # playbook de auditoría
└── channels/
    ├── eve.ts            # HTTP / REPL local
    └── github.ts         # integración GitHub
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Desarrollo con REPL |
| `pnpm build` | Compilar agente |
| `pnpm start` | Servir build |
| `pnpm typecheck` | Verificar TypeScript |

## Repo sugerido en GitHub

Nombre recomendado: **`kp-auditor`** (sin punto; GitHub y npm lo prefieren así).  
Versión del producto: **1.0** → tag `v1.0.0` al primer release.

## Licencia

Apache-2.0 (heredada del framework Eve).
