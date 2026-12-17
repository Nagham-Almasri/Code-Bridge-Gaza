import { FiEdit2 } from "react-icons/fi";

export default function ProfileTitle({
  onEdit,
  isEditing,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] md:text-3xl">
          Company Profile
        </h2>

        <p className="mt-2 text-sm text-[#64748B] md:text-base">
          Manage the information developers see about your company.
        </p>
      </div>

      {!isEditing && (
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3478F6] to-[#8038ED] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <FiEdit2 size={18} />
          Edit Profile
        </button>
      )}
    </div>
  );
}