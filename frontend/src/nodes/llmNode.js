// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="LLM"
    nodeType="llm"
    inputs={[
      { id: 'system', label: 'System' },
      { id: 'prompt', label: 'Prompt' },
    ]}
    outputs={[{ id: 'response', label: 'Response' }]}
    fields={[
      {
        key: 'model',
        label: 'Model',
        type: 'select',
        defaultValue: 'gpt-4o',
        options: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo', 'claude-3-opus'],
      },
    ]}
  />
);
