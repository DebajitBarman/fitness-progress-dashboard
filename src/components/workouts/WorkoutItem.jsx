import { Pencil, Trash2 } from "lucide-react";

function WorkoutItem({ workout, onDelete, onEdit }) {
  return (
    <tr className="border-b hover:bg-slate-50 transition">
      <td className="p-3">
        {workout.date}
      </td>

      <td className="p-3 font-medium">
        {workout.workout}
      </td>

      <td className="p-3">
        {workout.type}
      </td>

      <td className="p-3">
        {workout.duration} min
      </td>

      <td className="p-3 text-red-600 font-semibold">
        {workout.calories} kcal
      </td>

      <td className="p-3 text-blue-600">
        {workout.water || 0} L
      </td>

      <td className="p-3">
        {workout.weight || "-"} kg
      </td>

      <td className="p-3">
        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
          {workout.status}
        </span>
      </td>

      <td className="p-3">
        <div className="flex justify-center gap-3">

          <button
            onClick={() => onEdit(workout)}
            className="text-blue-600 hover:text-blue-800"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(workout.id)}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </td>
    </tr>
  );
}

export default WorkoutItem;