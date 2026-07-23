// mergeNode.js — merges two or more data streams
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Merge"
    nodeType="merge"
    inputs={[
      { id: 'a', label: 'A' },
      { id: 'b', label: 'B' },
    ]}
    outputs={[{ id: 'merged', label: 'Merged' }]}
    fields={[
      {
        key: 'strategy',
        label: 'Strategy',
        type: 'select',
        defaultValue: 'concat',
        options: ['concat', 'zip', 'merge objects', 'first', 'last'],
      },
      {
        key: 'separator',
        label: 'Separator',
        type: 'text',
        defaultValue: ', ',
      },
    ]}
  />
);
