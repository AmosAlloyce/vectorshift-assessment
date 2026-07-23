// conditionalNode.js — routes data based on a boolean condition
import { BaseNode } from './BaseNode';

export const ConditionalNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Conditional"
    nodeType="conditional"
    inputs={[{ id: 'input', label: 'Input' }]}
    outputs={[
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ]}
    fields={[
      {
        key: 'condition',
        label: 'Condition',
        type: 'text',
        defaultValue: 'x === true',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        defaultValue: '',
      },
    ]}
  />
);
