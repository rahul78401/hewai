const TOPS = [['XS', 14, 32, 26, 35], ['S', 14, 34, 28, 37], ['M', 15, 36, 30, 39], ['L', 16, 39, 33, 42], ['XL', 16, 42, 36, 45], ['XXL', 17, 45, 39, 48]]
const BOTTOMS = [['XS', '26 to 28', 26, 35], ['S', 30, 28, 37], ['M', 32, 30, 39], ['L', 34, 33, 42], ['XL', 36, 36, 45], ['XXL', '38 to 40', 39, 48]]

/** Sample body measurements, to be replaced with the client's own chart. */
export default function SizeTable({ bottoms }: { bottoms?: boolean }) {
  const head = bottoms ? ['Size', 'Number', 'Waist', 'Hip'] : ['Size', 'Shoulder', 'Bust', 'Waist', 'Hip']
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-line bg-white text-center">
        <thead className="bg-sand"><tr>{head.map((h) => <th key={h} className="px-3 py-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>{(bottoms ? BOTTOMS : TOPS).map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={`px-3 py-3 ${i ? '' : 'font-medium'}`}>{c}</td>)}</tr>)}</tbody>
      </table>
      <p className="mt-3 text-xs text-soft">Body measurements in inches. Between two sizes? Take the larger one for a relaxed fit.</p>
    </div>
  )
}
