// submit.js  — Part 4: sends pipeline to backend, shows result alert
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

// Strip any accidental trailing slash from the env var
const BACKEND_URL = (process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000').replace(/\/+$/, '');

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const { num_nodes, num_edges, is_dag } = await res.json();

      alert(
        `Pipeline Analysis\n` +
        `─────────────────\n` +
        `Nodes:  ${num_nodes}\n` +
        `Edges:  ${num_edges}\n` +
        `Is DAG: ${is_dag ? '✅ Yes' : '❌ No (contains a cycle)'}`
      );
    } catch (err) {
      alert(`Failed to submit pipeline:\n${err.message}`);
    }
  };

  return (
    <div className="submit-bar">
      <button className="submit-btn" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
};
