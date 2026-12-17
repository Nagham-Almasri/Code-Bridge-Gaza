import { FiSave } from "react-icons/fi";

export default function ProfileActions({ onCancel }) {
  return (
    <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 px-5 py-6 md:px-8 md:py-8">
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3478F6] to-[#8038ED] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <FiSave size={19} />
        Save Changes
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-3 font-semibold text-[#64748B] transition hover:bg-gray-50"
      >
        Cancel
      </button>
    </div>
  );
}