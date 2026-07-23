// apiNode.js — makes an HTTP API call
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="API Call"
    nodeType="api"
    inputs={[
      { id: 'body', label: 'Body' },
      { id: 'headers', label: 'Headers' },
    ]}
    outputs={[
      { id: 'response', label: 'Response' },
      { id: 'error', label: 'Error' },
    ]}
    fields={[
      {
        key: 'url',
        label: 'URL',
        type: 'text',
        defaultValue: 'https://api.example.com',
      },
      {
        key: 'method',
        label: 'Method',
        type: 'select',
        defaultValue: 'GET',
        options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      },
    ]}
  />
);
