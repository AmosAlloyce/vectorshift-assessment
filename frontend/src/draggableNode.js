// draggableNode.js
export const DraggableNode = ({ type, label, color = '#1C2536' }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
    event.target.style.cursor = 'grabbing';
  };

  return (
    <div
      className="draggable-node"
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => (e.target.style.cursor = 'grab')}
      style={{ '--node-color': color }}
      title={label}
    >
      <span
        className="draggable-node-dot"
        style={{ background: color }}
      />
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};
