// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    updateEdge,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    removeNode: (id) => {
        set({
            nodes: get().nodes.filter((node) => node.id !== id),
            edges: get().edges.filter((edge) => edge.source !== id && edge.target !== id),
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      const newEdge = {
        ...connection,
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
      };
      // An input (target handle) accepts only one connection. Drop any edge
      // already feeding that handle so we replace it instead of stacking
      // duplicate edges. (A source/output can still fan out to many targets.)
      const withoutOldTarget = get().edges.filter(
        (e) => !(e.target === connection.target && e.targetHandle === connection.targetHandle)
      );
      set({ edges: addEdge(newEdge, withoutOldTarget) });
    },
    // Drag an existing edge's endpoint to a new handle (reconnect).
    onEdgeUpdate: (oldEdge, newConnection) => {
      // Keep the edge being moved; drop any OTHER edge feeding the new target
      // handle so reconnecting also respects one-input-one-edge.
      const cleaned = get().edges.filter(
        (e) =>
          e.id === oldEdge.id ||
          !(e.target === newConnection.target && e.targetHandle === newConnection.targetHandle)
      );
      set({ edges: updateEdge(oldEdge, newConnection, cleaned) });
    },
    deleteEdge: (edgeId) => {
      set({ edges: get().edges.filter((e) => e.id !== edgeId) });
    },
    // Immutable update so React/Zustand reliably detect the change.
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, [fieldName]: fieldValue } }
            : node
        ),
      });
    },
  }));
