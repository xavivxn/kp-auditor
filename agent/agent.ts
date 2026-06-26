import { defineAgent } from "eve";

export default defineAgent({
  // Free-tier AI Gateway model (DeepSeek V4 Flash requires paid credits).
  // See docs/models.md for upgrades and free-tier filter.
  model: "alibaba/qwen3-coder",
  compaction: {
    thresholdPercent: 0.85,
  },
});
