import { createPresenter, ui } from '@mcpfusion/core';
import { YamlResponseModel } from '../models/index.js';

export const YamlResponsePresenter = createPresenter('YamlResponse')
  .schema(YamlResponseModel as any)
  .rules(['Display the YAML conversion result.'])
  .ui((data: any) => {
      if (!data.success) return [ui.markdown(`❌ **Conversion Error:** ${data.error}` as string)];
      return [ui.markdown(`✅ **Converted Output:** \n\`\`\`json\n${data.result}\n\`\`\`` as string)];
  });
