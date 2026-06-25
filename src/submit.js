// submit.js
// Sends the pipeline (nodes + edges) to the backend and shows the parsed
// result (node count, edge count, DAG status) in a friendly modal.

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { NodeIcon } from './nodes/icons';

const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const API_URL = `${BACKEND_URL}/pipelines/parse`;

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleSubmit = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });
            if (!response.ok) {
                throw new Error(`Server responded with ${response.status}`);
            }
            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError('Could not reach the backend. Make sure the server is running.');
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => {
        setResult(null);
        setError(null);
    };

    return (
        <>
            <button className="vs-btn" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Submitting…' : '▶ Submit'}
            </button>

            {(result || error) && (
                <div className="vs-modal-overlay" onClick={closeModal}>
                    <div className="vs-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
                        <button className="vs-modal__close" onClick={closeModal} aria-label="Close">
                            <NodeIcon name="close" size={16} />
                        </button>

                        {error ? (
                            <>
                                <div className="vs-modal__head">
                                    <span className="vs-modal__badge vs-modal__badge--err">
                                        <NodeIcon name="alert" size={20} />
                                    </span>
                                    <div>
                                        <h3 className="vs-modal__title">Submission failed</h3>
                                        <p className="vs-modal__sub">We couldn't analyze the pipeline.</p>
                                    </div>
                                </div>
                                <div className="vs-error">{error}</div>
                            </>
                        ) : (
                            <>
                                <div className="vs-modal__head">
                                    <span className="vs-modal__badge">
                                        <NodeIcon name="flow" size={20} />
                                    </span>
                                    <div>
                                        <h3 className="vs-modal__title">Pipeline analyzed</h3>
                                        <p className="vs-modal__sub">Here's what the backend found.</p>
                                    </div>
                                </div>
                                <div className="vs-stats">
                                    <div className="vs-stat">
                                        <div className="vs-stat__num">{result.num_nodes}</div>
                                        <div className="vs-stat__label">Nodes</div>
                                    </div>
                                    <div className="vs-stat">
                                        <div className="vs-stat__num">{result.num_edges}</div>
                                        <div className="vs-stat__label">Edges</div>
                                    </div>
                                </div>
                                <div className={`vs-dag ${result.is_dag ? 'vs-dag--yes' : 'vs-dag--no'}`}>
                                    <NodeIcon name={result.is_dag ? 'check' : 'alert'} size={16} />
                                    {result.is_dag ? 'Valid DAG — no cycles' : 'Not a DAG — contains a cycle'}
                                </div>
                            </>
                        )}

                        <div className="vs-modal__footer">
                            <button className="vs-modal__btn" onClick={closeModal}>Done</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
