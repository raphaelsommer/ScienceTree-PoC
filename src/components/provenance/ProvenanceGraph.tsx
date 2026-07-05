import { useMemo } from 'react'
import {
  Background,
  Controls,
  MarkerType,
  ReactFlow,
  type Edge,
  type Node,
  type NodeMouseHandler,
} from '@xyflow/react'
import type { Bit } from '@/types'
import { BitNode, type BitNodeData } from './BitNode'
import { BIT_TYPE_HEX } from './palette'
import { layoutBits } from './layout'

const nodeTypes = { bit: BitNode }

/**
 * The provenance / derivation DAG. Nodes are ScienceBits (coloured by type,
 * sized by reuse); a directed edge runs from each parent bit to the child that
 * builds on it. Layout is derived deterministically from the bits themselves.
 */
export function ProvenanceGraph({
  bits,
  selectedId,
  onSelect,
}: {
  bits: Bit[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}) {
  const nodes = useMemo<Node<BitNodeData>[]>(() => {
    return layoutBits(bits).map(({ bit, x, y }) => ({
      id: bit.id,
      type: 'bit',
      position: { x, y },
      data: {
        bitId: bit.id,
        type: bit.type,
        title: bit.title,
        reuseCount: bit.reuseCount,
        selected: bit.id === selectedId,
      },
    }))
  }, [bits, selectedId])

  const edges = useMemo<Edge[]>(() => {
    const ids = new Set(bits.map((b) => b.id))
    const list: Edge[] = []
    for (const bit of bits) {
      for (const parentId of bit.parents) {
        if (!ids.has(parentId)) continue
        const active = selectedId === bit.id || selectedId === parentId
        const color = BIT_TYPE_HEX[bit.type]
        list.push({
          id: `${parentId}->${bit.id}`,
          source: parentId,
          target: bit.id,
          animated: active,
          style: {
            stroke: active ? color : '#94a3b8',
            strokeWidth: active ? 2.5 : 1.5,
            opacity: selectedId && !active ? 0.35 : 1,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: active ? color : '#94a3b8',
            width: 18,
            height: 18,
          },
        })
      }
    }
    return list
  }, [bits, selectedId])

  const handleNodeClick: NodeMouseHandler = (_, node) => onSelect(node.id)

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={handleNodeClick}
      onPaneClick={() => onSelect(null)}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      minZoom={0.3}
      maxZoom={2}
      proOptions={{ hideAttribution: true }}
      nodesDraggable={false}
      nodesConnectable={false}
    >
      <Background color="#cbd5e1" gap={22} />
      <Controls showInteractive={false} />
    </ReactFlow>
  )
}
