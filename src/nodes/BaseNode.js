// BaseNode.js
// ---------------------------------------------------------------------------
// Generic, reusable node shell. Every node in the app renders through this
// component, so the card layout, styling, field handling, and handle wiring
// live in ONE place. Concrete nodes are declared as data (see nodeConfigs.js)
// or as thin wrappers that pass `fields`/`handles`/`children`.
//
// Props:
//   id, data            - injected by ReactFlow
//   title, icon         - header label + emoji/icon
//   description         - optional muted subtitle
//   handles             - [{ type, position, idSuffix, style, label }]
//   fields              - [{ type, key, label, options, default, ... }]
//   children            - optional custom body (e.g. Text node)
//   style               - optional inline style for the card (e.g. dynamic width)
// ---------------------------------------------------------------------------

import { Handle } from 'reactflow';
import { useStore } from '../store';
import { NodeIcon } from './icons';

// Resolve a field's current value from store data, falling back to its default.
const resolveValue = (data, id, field) => {
  const stored = data?.[field.key];
  if (stored !== undefined) return stored;
  if (typeof field.default === 'function') return field.default(id);
  return field.default ?? (field.type === 'toggle' ? false : '');
};

const Field = ({ id, data, field, onChange }) => {
  const value = resolveValue(data, id, field);

  switch (field.type) {
    case 'pill':
      return (
        <input
          className="vs-pill nodrag"
          type="text"
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.key, e.target.value)}
        />
      );

    case 'select':
      return (
        <div className="vs-field">
          <div className="vs-field__top">
            <label className="vs-field__label">{field.label}</label>
            {field.link && <span className="vs-field__link">{field.link}</span>}
          </div>
          <select
            className="vs-select nodrag"
            value={value}
            onChange={(e) => onChange(field.key, e.target.value)}
          >
            {field.options.map((opt) => {
              const o = typeof opt === 'string' ? { value: opt, label: opt } : opt;
              return <option key={o.value} value={o.value}>{o.label}</option>;
            })}
          </select>
        </div>
      );

    case 'textarea':
      return (
        <div className="vs-field">
          {field.label && <label className="vs-field__label">{field.label}</label>}
          <textarea
            className="vs-textarea nodrag"
            rows={field.rows || 2}
            value={value}
            placeholder={field.placeholder}
            onChange={(e) => onChange(field.key, e.target.value)}
          />
        </div>
      );

    case 'toggle':
      return (
        <div className="vs-toggle-row">
          <label className="vs-field__label">{field.label}</label>
          <button
            type="button"
            className={`vs-toggle nodrag ${value ? 'vs-toggle--on' : ''}`}
            onClick={() => onChange(field.key, !value)}
            aria-pressed={value}
          />
        </div>
      );

    case 'display':
      return <div className="vs-display">{field.text}</div>;

    case 'text':
    default:
      return (
        <div className="vs-field">
          {field.label && <label className="vs-field__label">{field.label}</label>}
          <input
            className="vs-input nodrag"
            type="text"
            value={value}
            placeholder={field.placeholder}
            onChange={(e) => onChange(field.key, e.target.value)}
          />
        </div>
      );
  }
};

export const BaseNode = ({
  id,
  data,
  title,
  icon,
  description,
  handles = [],
  fields = [],
  children,
  style,
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const removeNode = useStore((state) => state.removeNode);

  const onChange = (key, value) => updateNodeField(id, key, value);

  return (
    <div className="vs-node" style={style}>
      {handles.map((h) => (
        <Handle
          key={h.idSuffix}
          type={h.type}
          position={h.position}
          id={`${id}-${h.idSuffix}`}
          style={h.style}
          className="vs-handle"
        />
      ))}

      <div className="vs-node__header">
        {icon && <span className="vs-node__icon"><NodeIcon name={icon} /></span>}
        <span className="vs-node__title">{title}</span>
        <span className="vs-node__controls">
          <button className="nodrag" title="Delete node" onClick={() => removeNode(id)}>✕</button>
        </span>
      </div>

      {description && <div className="vs-node__desc">{description}</div>}

      <div className="vs-node__body">
        {fields.map((field) => (
          <Field key={field.key} id={id} data={data} field={field} onChange={onChange} />
        ))}
        {children}
      </div>
    </div>
  );
};
