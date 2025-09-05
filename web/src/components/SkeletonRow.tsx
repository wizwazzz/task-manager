export default function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="p-2">
        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
      </td>
      <td className="p-2">
        <div className="h-4 bg-slate-200 rounded w-full"></div>
      </td>
      <td className="p-2">
        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
      </td>
      <td className="p-2">
        <div className="h-8 bg-slate-200 rounded w-20"></div>
      </td>
    </tr>
  );
}