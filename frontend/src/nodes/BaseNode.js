// BaseNode.js
// Shared abstraction for all pipeline nodes.
// inputs / outputs: [{ id, label, position?, style? }]
// fields: [{ key, label, type, defaultValue, options? }]
//   type = 'text' | 'select' | 'textarea'

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

const NODE_COLORS = {
  customInput:  { header: '#4f46e5', dot: '#818cf8' },
  customOutput: { header: '#0891b2', dot: '#67e8f9' },
  llm:          { header: '#7c3aed', dot: '#c4b5fd' },
  text:         { header: '#059669', dot: '#6ee7b7' },
  filter:       { header: '#b45309', dot: '#fcd34d' },
  transform:    { header: '#dc2626', dot: '#fca5a5' },
  merge:        { header: '#0284c7', dot: '#7dd3fc' },
  api:          { header: '#6d28d9', dot: '#d8b4fe' },
  note:         { header: '#475569', dot: '#94a3b8' },
  conditional:  { header: '#c2410c', dot: '#fdba74' },
};

export const BaseNode = ({
  id,
  data,
  title,
  nodeType,
  inputs = [],
  outputs = [],
  fields = [],
  children,
  style = {},
}) => {
  const { header = '#4f46e5', dot = '#818cf8' } = NODE_COLORS[nodeType] ?? NODE_COLORS.customInput;

  const initState = {};
  fields.forEach(({ key, defaultValue }) => {
    initState[key] = data?.[key] ?? defaultValue ?? '';
  });
  const [fieldValues, setFieldValues] = useState(initState);

  const handleChange = (key) => (e) => {
    setFieldValues((prev) => ({ ...prev, [key]: e.target.value }));
  };

  return (
    <div className="base-node" style={style}>
      {inputs.map((inp, i) => (
        <Handle
          key={inp.id}
          type="target"
          position={inp.position ?? Position.Left}
          id={`${id}-${inp.id}`}
          style={{
            top: inputs.length === 1 ? '50%' : `${((i + 1) / (inputs.length + 1)) * 100}%`,
            background: dot,
            border: `2px solid ${header}`,
            width: 10,
            height: 10,
            ...inp.style,
          }}
        />
      ))}

      <div className="base-node-header" style={{ background: header }}>
        <span className="base-node-title">{title}</span>
        <span className="base-node-dot" style={{ background: dot }} />
      </div>

      <div className="base-node-body">
        {fields.map(({ key, label, type = 'text', options = [] }) => (
          <div className="base-node-field" key={key}>
            <label className="base-node-label">{label}</label>
            {type === 'select' ? (
              <select
                className="base-node-select"
                value={fieldValues[key]}
                onChange={handleChange(key)}
              >
                {options.map((opt) =>
                  typeof opt === 'string' ? (
                    <option key={opt} value={opt}>{opt}</option>
                  ) : (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  )
                )}
              </select>
            ) : type === 'textarea' ? (
              <textarea
                className="base-node-textarea"
                value={fieldValues[key]}
                onChange={handleChange(key)}
                rows={3}
              />
            ) : (
              <input
                className="base-node-input"
                type="text"
                value={fieldValues[key]}
                onChange={handleChange(key)}
              />
            )}
          </div>
        ))}
        {children}
      </div>

      {outputs.map((out, i) => (
        <Handle
          key={out.id}
          type="source"
          position={out.position ?? Position.Right}
          id={`${id}-${out.id}`}
          style={{
            top: outputs.length === 1 ? '50%' : `${((i + 1) / (outputs.length + 1)) * 100}%`,
            background: dot,
            border: `2px solid ${header}`,
            width: 10,
            height: 10,
            ...out.style,
          }}
        />
      ))}
    </div>
  );
};
