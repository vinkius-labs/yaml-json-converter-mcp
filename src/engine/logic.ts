import yaml from 'js-yaml';

export async function convertYaml(payload: string, direction: 'yaml2json' | 'json2yaml' = 'yaml2json') {
    try {
        if (!payload) throw new Error('Payload string is required.');

        let resultStr = '';
        
        if (direction === 'yaml2json') {
            const obj = yaml.load(payload);
            resultStr = JSON.stringify(obj, null, 2);
        } else {
            const obj = JSON.parse(payload);
            resultStr = yaml.dump(obj, { indent: 2, noRefs: true });
        }
        
        const resultData = {
            direction,
            output: resultStr
        };
        
        return { success: true, result: JSON.stringify(resultData), error: '' };
    } catch (e: any) {
        return { success: false, result: '', error: e.message };
    }
}
