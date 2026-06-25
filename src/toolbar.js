// toolbar.js
// Node palette: searchable, grouped into category tabs (VectorShift-style).

import { useMemo, useState } from 'react';
import { DraggableNode } from './draggableNode';
import { NodeIcon } from './nodes/icons';

const NODE_GROUPS = [
    {
        group: 'Start',
        items: [
            { type: 'customInput', label: 'Input', icon: 'input' },
            { type: 'customOutput', label: 'Output', icon: 'output' },
            { type: 'text', label: 'Text', icon: 'text' },
            { type: 'note', label: 'Note', icon: 'note' },
        ],
    },
    {
        group: 'AI',
        items: [{ type: 'llm', label: 'LLM', icon: 'llm' }],
    },
    {
        group: 'Logic',
        items: [
            { type: 'math', label: 'Math', icon: 'math' },
            { type: 'filter', label: 'Filter', icon: 'filter' },
        ],
    },
    {
        group: 'Data',
        items: [
            { type: 'api', label: 'API', icon: 'api' },
            { type: 'image', label: 'Image', icon: 'image' },
        ],
    },
];

export const PipelineToolbar = () => {
    const [activeTab, setActiveTab] = useState(NODE_GROUPS[0].group);
    const [query, setQuery] = useState('');

    const visibleItems = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (q) {
            // searching ignores the active tab and matches across all groups
            return NODE_GROUPS.flatMap((g) => g.items).filter((it) =>
                it.label.toLowerCase().includes(q)
            );
        }
        return NODE_GROUPS.find((g) => g.group === activeTab)?.items ?? [];
    }, [query, activeTab]);

    return (
        <div className="vs-toolbar">
            <div className="vs-toolbar__search">
                <NodeIcon name="search" size={16} />
                <input
                    placeholder="Search Nodes"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            {!query && (
                <div className="vs-tabs">
                    {NODE_GROUPS.map((g) => (
                        <button
                            key={g.group}
                            className={`vs-tab ${activeTab === g.group ? 'vs-tab--active' : ''}`}
                            onClick={() => setActiveTab(g.group)}
                        >
                            {g.group}
                        </button>
                    ))}
                </div>
            )}

            <div className="vs-chips">
                {visibleItems.map((it) => (
                    <DraggableNode key={it.type} type={it.type} label={it.label} icon={it.icon} />
                ))}
                {visibleItems.length === 0 && (
                    <span style={{ fontSize: 13, color: 'var(--muted-text)' }}>No matching nodes.</span>
                )}
            </div>
        </div>
    );
};
