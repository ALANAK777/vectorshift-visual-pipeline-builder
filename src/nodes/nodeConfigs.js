// nodeConfigs.js
// ---------------------------------------------------------------------------
// Declarative definitions for every config-driven node. Adding a new node is
// just a new entry here (title, icon, handles, fields) + a toolbar entry --
// no copy-pasted JSX. The Text node is the one exception (custom logic) and
// lives in textNode.js.
//
// Handle ids are built by BaseNode as `${nodeId}-${idSuffix}`, preserving the
// original handle ids (e.g. customInput source = `${id}-value`).
// ---------------------------------------------------------------------------

import { Position } from 'reactflow';

export const nodeConfigs = {
  customInput: {
    title: 'Input',
    icon: 'input',
    description: 'Pass data of different types into your workflow.',
    handles: [{ type: 'source', position: Position.Right, idSuffix: 'value' }],
    fields: [
      { type: 'pill', key: 'inputName', default: (id) => id.replace('customInput-', 'input_') },
      { type: 'select', key: 'inputType', label: 'Type', link: 'Dropdown', default: 'Text', options: ['Text', 'File'] },
    ],
  },

  customOutput: {
    title: 'Output',
    icon: 'output',
    description: 'Output data of different types from your workflow.',
    handles: [{ type: 'target', position: Position.Left, idSuffix: 'value' }],
    fields: [
      { type: 'pill', key: 'outputName', default: (id) => id.replace('customOutput-', 'output_') },
      { type: 'select', key: 'outputType', label: 'Type', link: 'Dropdown', default: 'Text', options: ['Text', 'Image'] },
    ],
  },

  llm: {
    title: 'LLM',
    icon: 'llm',
    description: 'Run a prompt through a large language model.',
    handles: [
      { type: 'target', position: Position.Left, idSuffix: 'system', style: { top: `${100 / 3}%` } },
      { type: 'target', position: Position.Left, idSuffix: 'prompt', style: { top: `${200 / 3}%` } },
      { type: 'source', position: Position.Right, idSuffix: 'response' },
    ],
    fields: [
      { type: 'select', key: 'model', label: 'Model', link: 'Dropdown', default: 'gpt-4o', options: ['gpt-4o', 'claude-opus-4-8', 'gpt-4o-mini'] },
      { type: 'display', key: 'note', text: 'Connect a system prompt and a prompt.' },
    ],
  },

  // ----- 5 new nodes demonstrating the abstraction's flexibility -----

  math: {
    title: 'Math',
    icon: 'math',
    description: 'Combine two numeric inputs with an operator.',
    handles: [
      { type: 'target', position: Position.Left, idSuffix: 'a', style: { top: '35%' } },
      { type: 'target', position: Position.Left, idSuffix: 'b', style: { top: '65%' } },
      { type: 'source', position: Position.Right, idSuffix: 'result' },
    ],
    fields: [
      { type: 'select', key: 'op', label: 'Operator', default: '+', options: [
        { value: '+', label: '＋ Add' },
        { value: '-', label: '− Subtract' },
        { value: '*', label: '× Multiply' },
        { value: '/', label: '÷ Divide' },
      ] },
    ],
  },

  filter: {
    title: 'Filter',
    icon: 'filter',
    description: 'Keep items matching a condition.',
    handles: [
      { type: 'target', position: Position.Left, idSuffix: 'input' },
      { type: 'source', position: Position.Right, idSuffix: 'output' },
    ],
    fields: [
      { type: 'text', key: 'condition', label: 'Condition', placeholder: 'e.g. value > 10', default: '' },
    ],
  },

  api: {
    title: 'API',
    icon: 'api',
    description: 'Make an HTTP request and emit the response.',
    handles: [{ type: 'source', position: Position.Right, idSuffix: 'response' }],
    fields: [
      { type: 'text', key: 'url', label: 'URL', placeholder: 'https://api.example.com', default: '' },
      { type: 'select', key: 'method', label: 'Method', link: 'Dropdown', default: 'GET', options: ['GET', 'POST', 'PUT', 'DELETE'] },
    ],
  },

  note: {
    title: 'Note',
    icon: 'note',
    description: 'A free-form comment. No connections.',
    handles: [],
    fields: [
      { type: 'textarea', key: 'note', placeholder: 'Write a note...', rows: 3, default: '' },
    ],
  },

  image: {
    title: 'Image',
    icon: 'image',
    description: 'Reference an image by URL.',
    handles: [{ type: 'source', position: Position.Right, idSuffix: 'image' }],
    fields: [
      { type: 'text', key: 'src', label: 'Image URL', placeholder: 'https://.../image.png', default: '' },
      { type: 'display', key: 'hint', text: 'Outputs the image reference downstream.' },
    ],
  },
};
