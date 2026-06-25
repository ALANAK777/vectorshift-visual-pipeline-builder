// nodes/index.js
// ---------------------------------------------------------------------------
// Single source of truth for ReactFlow's `nodeTypes`. Config-driven nodes are
// generated from nodeConfigs.js via BaseNode; the Text node is registered
// directly. ui.js imports `nodeTypes` from here.
// ---------------------------------------------------------------------------

import { BaseNode } from './BaseNode';
import { nodeConfigs } from './nodeConfigs';
import { TextNode } from './textNode';

// Build a component for each config entry once, at module load.
const configNodeTypes = Object.fromEntries(
  Object.entries(nodeConfigs).map(([type, config]) => {
    const NodeComponent = (props) => <BaseNode {...props} {...config} />;
    NodeComponent.displayName = `${type}Node`;
    return [type, NodeComponent];
  })
);

export const nodeTypes = {
  ...configNodeTypes,
  text: TextNode,
};
