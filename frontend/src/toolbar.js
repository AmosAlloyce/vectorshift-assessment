// toolbar.js
import { DraggableNode } from './draggableNode';

const NODE_DEFS = [
  { type: 'customInput',  label: 'Input',       color: '#4f46e5' },
  { type: 'customOutput', label: 'Output',      color: '#0891b2' },
  { type: 'llm',          label: 'LLM',         color: '#7c3aed' },
  { type: 'text',         label: 'Text',        color: '#059669' },
  { type: 'filter',       label: 'Filter',      color: '#b45309' },
  { type: 'transform',    label: 'Transform',   color: '#dc2626' },
  { type: 'merge',        label: 'Merge',       color: '#0284c7' },
  { type: 'api',          label: 'API Call',    color: '#6d28d9' },
  { type: 'conditional',  label: 'Conditional', color: '#c2410c' },
];

export const PipelineToolbar = () => (
  <div className="toolbar">
    <div className="toolbar-brand">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.2">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
      </svg>
      <span className="toolbar-title">VectorShift Pipeline</span>
    </div>
    <div className="toolbar-nodes">
      {NODE_DEFS.map(({ type, label, color }) => (
        <DraggableNode key={type} type={type} label={label} color={color} />
      ))}
    </div>
  </div>
);
