// textNode.js  — Part 3: dynamic resize + {{ variable }} handles
import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVars = (text) => {
  const vars = [];
  const seen = new Set();
  let m;
  const re = new RegExp(VARIABLE_REGEX.source, 'g');
  while ((m = re.exec(text)) !== null) {
    if (!seen.has(m[1])) { seen.add(m[1]); vars.push(m[1]); }
  }
  return vars;
};

// Min/max node dimensions
const MIN_W = 200;
const MIN_H = 80;
const CHAR_W = 8;
const LINE_H = 20;
const PADDING = 48; // header + padding

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const taRef = useRef(null);

  const vars = extractVars(text);

  // Dynamic size: width based on longest line, height based on line count
  const lines = text.split('\n');
  const longestLine = Math.max(...lines.map((l) => l.length));
  const nodeW = Math.max(MIN_W, longestLine * CHAR_W + 40);
  const nodeH = Math.max(MIN_H, lines.length * LINE_H + PADDING);

  useEffect(() => {
    if (taRef.current) {
      taRef.current.style.height = 'auto';
      taRef.current.style.height = `${taRef.current.scrollHeight}px`;
    }
  }, [text]);

  return (
    <div
      className="base-node"
      style={{ width: nodeW, minHeight: nodeH, transition: 'width 0.15s, min-height 0.15s' }}
    >
      {/* Dynamic variable handles on the left */}
      {vars.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-var-${v}`}
          style={{
            top: `${((i + 1) / (vars.length + 1)) * 100}%`,
            background: '#6ee7b7',
            border: '2px solid #059669',
            width: 10,
            height: 10,
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: 10,
              color: '#059669',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            {v}
          </span>
        </Handle>
      ))}

      <div className="base-node-header" style={{ background: '#059669' }}>
        <span className="base-node-title">Text</span>
        <span className="base-node-dot" style={{ background: '#6ee7b7' }} />
      </div>

      <div className="base-node-body">
        <div className="base-node-field">
          <label className="base-node-label">Text</label>
          <textarea
            ref={taRef}
            className="base-node-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ width: '100%', resize: 'none', overflow: 'hidden' }}
          />
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ background: '#6ee7b7', border: '2px solid #059669', width: 10, height: 10 }}
      />
    </div>
  );
};
