import { defineModel } from '@mcpfusion/core';

export const YamlResponseModel = defineModel('YamlResponse', (m) => {
    m.casts({
        success: m.boolean('Success flag'),
        result: m.string('JSON stringified conversion results'),
        error: m.string('Optional error')
    });
});
