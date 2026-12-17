export default function ProfileField({
  label,
  name,
  value,
  fullWidth = false,
  multiline = false,
  isEditing = false,
  readOnly = false,
  onChange,
  type = "text",
}) {
  const canEdit = isEditing && !readOnly;

  const inputClasses =
    "w-full rounded-2xl border border-[#E5E7EB] bg-white px-4 py-4 text-sm text-[#111827] outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 md:text-base";

  return (
    <div className={fullWidth ? "md:col-span-2" : ""}>
      <label
        htmlFor={canEdit ? name : undefined}
        className="mb-3 block text-xs font-bold uppercase tracking-wide text-[#94A3B8] md:text-sm"
      >
        {label}
      </label>

      {canEdit ? (
        multiline ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className={`${inputClasses} min-h-[130px] resize-y`}
          />
        ) : (
          <input
            id={name}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className={`${inputClasses} min-h-[54px]`}
          />
        )
      ) : (
        <div
          className={`break-words rounded-2xl bg-[#F7F8FA] px-4 py-4 text-sm leading-relaxed text-[#111827] md:text-base ${
            multiline
              ? "min-h-[130px] whitespace-pre-wrap"
              : "min-h-[54px]"
          }`}
        >
          {value || "Not provided"}
        </div>
      )}
    </div>
  );
}