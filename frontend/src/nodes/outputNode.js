// outputNode.js
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Output"
    nodeType="customOutput"
    inputs={[{ id: 'value', label: 'Value' }]}
    fields={[
      {
        key: 'outputName',
        label: 'Name',
        type: 'text',
        defaultValue: id.replace('customOutput-', 'output_'),
      },
      {
        key: 'outputType',
        label: 'Type',
        type: 'select',
        defaultValue: 'Text',
        options: ['Text', 'Image'],
      },
    ]}
  />
);
