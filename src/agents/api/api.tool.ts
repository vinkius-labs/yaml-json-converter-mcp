import { f } from '../../mcpfusion.js';
import { YamlResponsePresenter } from '../../views/index.js';
import { convertYaml } from '../../engine/logic.js';

export const convertYamlTool = f.action('convert_yaml')
    .describe('Converts massive YAML files to JSON and vice-versa, preventing indentation hallucinations by the LLM.')
    .instructions('Use this tool to convert YAML text into JSON or vice versa. Pass the source string and the desired direction. The engine handles complex nested structures, arrays, and multiline values deterministically.')
    .withString('payload', 'The raw string payload (either YAML or JSON).')
    .withOptionalString('direction', 'The conversion direction: "yaml2json" or "json2yaml". Default is "yaml2json".')
    .returns(YamlResponsePresenter)
    .handle(async (i) => await convertYaml(i.payload, i.direction as any));
