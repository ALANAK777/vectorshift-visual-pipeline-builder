// textNode.js
// ---------------------------------------------------------------------------
// The Text node is the one custom node. It reuses BaseNode for the shared
// shell but adds two behaviours (assessment Part 3):
//   1. The textarea auto-grows (height + node width) as the user types.
//   2. Any valid `{{ variable }}` reference becomes a left-side target Handle.
// ---------------------------------------------------------------------------

import { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

// {{ validJsIdentifier }} -> capture the identifier
const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVariables = (text) => {
  const names = new Set();
  let match;
  VAR_REGEX.lastIndex = 0;
  while ((match = VAR_REGEX.exec(text)) !== null) {
    names.add(match[1]);
  }
  return [...names];
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();
  const [text, setText] = useState(data?.text ?? '{{ input }}');
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(text), [text]);

  // Grow the textarea to fit its content (height).
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(autoResize, [text, autoResize]);

  // Re-measure handle positions whenever the variable set changes, otherwise
  // ReactFlow keeps stale coordinates and edges attach in the wrong place.
  useEffect(() => {
    updateNodeInternals(id);
  }, [variables.length, id, updateNodeInternals]);

  // Node width grows with the longest line (clamped).
  const width = useMemo(() => {
    const longest = text.split('\n').reduce((m, line) => Math.max(m, line.length), 0);
    return Math.min(Math.max(longest * 7.5 + 80, 240), 480);
  }, [text]);

  const handles = [
    ...variables.map((name, i) => ({
      type: 'target',
      position: Position.Left,
      idSuffix: name,
      style: { top: `${((i + 1) / (variables.length + 1)) * 100}%` },
    })),
    { type: 'source', position: Position.Right, idSuffix: 'output' },
  ];

  const handleChange = (e) => {
    setText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon="text"
      description="Compose text. Use {{ variable }} to expose inputs."
      handles={handles}
      style={{ width }}
    >
      <div className="vs-field">
        <label className="vs-field__label">Text</label>
        <textarea
          ref={textareaRef}
          className="vs-textarea nodrag"
          value={text}
          onChange={handleChange}
          placeholder='Type "{{" to utilize variables'
        />
      </div>
      {variables.length > 0 && (
        <div className="vs-varhints">
          {variables.map((v) => (
            <span key={v} className="vs-varhint">{v}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
