import { useMemo } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = ["#6366F1", "#22C55E", "#F97316", "#EF4444", "#06B6D4"];

export default function CategoryChart() {
  const tx = useSelector((s: RootState) => s.budget.transactions);

  const data = useMemo(() => {
    const map = new Map<string, number>();
    tx.filter(t => t.type === "expense").forEach(t => {
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [tx]);

  return (
    <div className="rounded-2xl shadow p-4 bg-white/80 backdrop-blur border border-white/40">
      <h2 className="font-semibold mb-2">Spending by category</h2>
      <div className="h-56">
        {data.length === 0 ? (
          <p className="opacity-70">No expenses yet — add one to see the chart.</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
                <Tooltip
                    formatter={(value) =>
                        typeof value === "number" ? `€${value.toFixed(2)}` : value
                    }
                    />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {data.map((d, i) => (
          <span
            key={d.name}
            className="text-sm px-2 py-1 rounded-full border"
            style={{ borderColor: COLORS[i % COLORS.length] }}
          >
            <span className="font-medium">{d.name}</span>: €{d.value.toFixed(2)}
          </span>
        ))}
      </div>
    </div>
  );
}
