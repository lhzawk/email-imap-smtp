import { type PluginContext } from "@lmstudio/sdk";
import { pluginConfigSchematics } from "./config";
import { promptPreprocessor } from "./promptPreprocessor";
import { toolsProvider } from "./toolsProvider";

export async function main(context: PluginContext) {
  context.withConfigSchematics(pluginConfigSchematics);
  context.withToolsProvider(toolsProvider);
  context.withPromptPreprocessor(promptPreprocessor);
}
