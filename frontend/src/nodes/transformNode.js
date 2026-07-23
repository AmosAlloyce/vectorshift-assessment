// transformNode.js — applies a transformation/mapping to data
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Transform"
    nodeType="transform"
    inputs={[{ id: 'input', label: 'Input' }]}
    outputs={[{ id: 'output', label: 'Output' }]}
    fields={[
      {
        key: 'operation',
        label: 'Operation',
        type: 'select',
        defaultValue: 'uppercase',
        options: ['uppercase', 'lowercase', 'trim', 'reverse', 'stringify', 'parse JSON'],
      },
      {
        key: 'customExpr',
        label: 'Custom Expr',
        type: 'text',
        defaultValue: '',
      },
    ]}
  />
);
