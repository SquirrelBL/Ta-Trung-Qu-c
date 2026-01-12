import { Edge, Node } from 'reactflow';
import { N8nWorkflowData, NodeType } from '../types';

export const convertN8nToReactFlow = (workflow: N8nWorkflowData) => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  
  // Create a map of Node Name -> Node ID for efficient edge creation
  // n8n connection logic uses Node Names, but React Flow needs IDs.
  const nameToIdMap: Record<string, string> = {};

  workflow.nodes.forEach((n8nNode) => {
    nameToIdMap[n8nNode.name] = n8nNode.id;

    const isSticky = n8nNode.type === 'n8n-nodes-base.stickyNote';
    
    nodes.push({
      id: n8nNode.id,
      type: isSticky ? NodeType.StickyNote : NodeType.Action,
      position: { x: n8nNode.position[0], y: n8nNode.position[1] },
      data: {
        label: n8nNode.name,
        subLabel: n8nNode.type.split('.').pop(), // "set", "httpRequest", etc.
        type: n8nNode.type,
        parameters: n8nNode.parameters,
        sourceId: n8nNode.id,
      },
      // Styling properties for React Flow
      style: isSticky ? { zIndex: -1 } : { zIndex: 10 },
    });
  });

  // Process Connections
  // n8n structure: { "Source Node Name": { main: [ [ { node: "Target Node Name", ... } ] ] } }
  Object.entries(workflow.connections).forEach(([sourceName, connectionData]) => {
    const sourceId = nameToIdMap[sourceName];
    
    if (!sourceId) return;

    if (connectionData.main) {
      connectionData.main.forEach((outputIndex, index) => {
        outputIndex.forEach((conn) => {
            const targetId = nameToIdMap[conn.node];
            if (targetId) {
                edges.push({
                    id: `e-${sourceId}-${targetId}-${index}`,
                    source: sourceId,
                    target: targetId,
                    animated: true,
                    style: { stroke: '#888', strokeWidth: 2 },
                    type: 'smoothstep', // nice curved orthogonal lines
                });
            }
        });
      });
    }
  });

  return { nodes, edges };
};
