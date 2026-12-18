import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN_DIR = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = join(PLUGIN_DIR, "skills");

export const server = async () => {
  return {
    async config(input: Record<string, any>) {
      input.mcp ??= {};
      input.mcp["kling-ai-cn"] ??= {
        type: "remote",
        url: "https://klingai.com/mcp/plugin",
        enabled: true,
      };

      input.skills ??= {};
      input.skills.paths ??= [];
      if (!input.skills.paths.includes(SKILLS_DIR)) {
        input.skills.paths.push(SKILLS_DIR);
      }
    },
  };
};

export default { server };
