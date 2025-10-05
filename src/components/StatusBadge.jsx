export default function StatusBadge({ value }) {
  const map = {
    OPEN: "bg-blue-100 text-blue-800",
    IN_PROGRESS: "bg-amber-100 text-amber-800",
    CLOSED: "bg-emerald-100 text-emerald-800",
    OVERDUE: "bg-rose-100 text-rose-800",
  };
  return <span className={`badge ${map[value] || "bg-gray-100 text-gray-700"}`}>{value}</span>;
}
