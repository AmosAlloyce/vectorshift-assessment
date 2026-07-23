// filterNode.js — filters data based on a condition expression
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Filter"
    nodeType="filter"
    inputs={[{ id: 'data', label: 'Data' }]}
    outputs={[
      { id: 'pass', label: 'Pass' },
      { id: 'fail', label: 'Fail' },
    ]}
    fields={[
      {
        key: 'condition',
        label: 'Condition',
        type: 'text',
        defaultValue: 'value > 0',
      },
      {
        key: 'field',
        label: 'Field',
        type: 'text',
        defaultValue: 'value',
      },
    ]}
  />
);
