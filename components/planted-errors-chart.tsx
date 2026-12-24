// Counts from docs/data_quality_injections.md in the sales-analytics-platform repo (seed 42, scale 1.0).
const rows = [
  { issue: "Duplicated order lines", count: 895, handling: "Collapsed to one" },
  { issue: "Negative quantities", count: 716, handling: "Set aside with a reason" },
  { issue: "Late orders", count: 698, handling: "Picked up on arrival" },
  { issue: "Products that don't exist", count: 538, handling: "Set aside with a reason" },
  { issue: "Messy customer text", count: 160, handling: "Cleaned, no rows lost" },
  { issue: "Missing emails", count: 120, handling: "Kept, raises a warning" },
  { issue: "Messy product text", count: 20, handling: "Cleaned, no rows lost" },
]

const max = Math.max(...rows.map((row) => row.count))
const total = rows.reduce((sum, row) => sum + row.count, 0)

export function PlantedErrorsChart() {
  return (
    <table className="w-full text-left text-sm">
      <caption className="mb-4 text-left text-base text-muted-foreground">
        {total.toLocaleString("en-US")} bad records planted among 264,330 rows, and what the
        pipeline does with each kind
      </caption>
      <thead className="sr-only md:not-sr-only">
        <tr className="text-muted-foreground">
          <th scope="col" className="py-2 pr-4 font-medium">Problem</th>
          <th scope="col" className="py-2 pr-4 font-medium">Records</th>
          <th scope="col" className="py-2 font-medium">What happens</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.issue}
            className="block border-t border-border py-3 md:table-row md:py-0"
          >
            <th
              scope="row"
              className="block font-medium text-foreground md:table-cell md:w-56 md:py-3 md:pr-4"
            >
              {row.issue}
            </th>
            <td className="block py-1 md:table-cell md:py-3 md:pr-4">
              <div className="flex items-center gap-2">
                <div
                  aria-hidden="true"
                  className="h-3 rounded-r bg-primary"
                  style={{ width: `${(row.count / max) * 80}%` }}
                />
                <span className="tabular-nums text-foreground">{row.count}</span>
              </div>
            </td>
            <td className="block text-muted-foreground md:table-cell md:w-52 md:py-3">
              {row.handling}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
