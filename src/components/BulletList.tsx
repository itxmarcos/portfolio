import type { BulletNode } from '../data/profile'

/** A list of points, where a point can have its own points under it. */
export default function BulletList({ nodes }: { nodes: BulletNode[] }) {
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.text}>
          {node.text}
          {node.children && <BulletList nodes={node.children} />}
        </li>
      ))}
    </ul>
  )
}
