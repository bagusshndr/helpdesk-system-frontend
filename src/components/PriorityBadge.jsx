export default function PriorityBadge({ value }) {
  const map = { LOW:"bg-gray-100 text-gray-700", MEDIUM:"bg-purple-100 text-purple-800", HIGH:"bg-rose-100 text-rose-800" };
  return <span className={`badge ${map[value] || ""}`}>{value}</span>;
}
