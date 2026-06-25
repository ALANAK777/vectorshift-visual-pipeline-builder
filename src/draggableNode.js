// draggableNode.js
// A single draggable palette chip (icon on top, label below).

import { NodeIcon } from './nodes/icons';

export const DraggableNode = ({ type, label, icon }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType };
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    return (
      <div
        className="vs-chip-node"
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
        {icon && <span className="vs-chip-node__icon"><NodeIcon name={icon} size={22} /></span>}
        <span className="vs-chip-node__label">{label}</span>
      </div>
    );
  };
