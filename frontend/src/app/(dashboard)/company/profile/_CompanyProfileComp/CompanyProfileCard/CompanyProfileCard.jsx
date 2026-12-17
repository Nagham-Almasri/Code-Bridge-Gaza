import { LuBuilding2 } from "react-icons/lu";
import ProfileField from "../ProfileField/ProfileField";
import ProfileActions from "../ProfileActions/ProfileActions";

export default function CompanyProfileCard({
  company,
  isEditing,
  onChange,
  onSave,
  onCancel,
}) {
  return (
    <form
      onSubmit={onSave}
      className="w-full max-w-5xl overflow-hidden rounded-[25px] border border-[#E9ECF3] bg-white shadow-sm"
    >
      {/* Company Banner */}
      <div className="flex items-center gap-5 bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-5 py-7 text-white md:px-8 md:py-8">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 md:h-[72px] md:w-[72px]">
          <LuBuilding2 size={32} />
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-xl font-extrabold md:text-2xl">
            {company.name}
          </h3>

          <p className="mt-1 text-sm text-indigo-200 md:text-base">
            {company.location}
          </p>
        </div>
      </div>

      {/* Company Information */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-7 p-5 md:grid-cols-2 md:p-8">
        <ProfileField
          label="Company Name"
          name="name"
          value={company.name}
          isEditing={isEditing}
          onChange={onChange}
        />

        <ProfileField
          label="Company Email"
          name="email"
          value={company.email}
          isEditing={isEditing}
          readOnly
        />

        <ProfileField
          label="Company Description"
          name="description"
          value={company.description}
          isEditing={isEditing}
          onChange={onChange}
          fullWidth
          multiline
        />

        <ProfileField
          label="Phone Number"
          name="phone"
          type="tel"
          value={company.phone}
          isEditing={isEditing}
          onChange={onChange}
        />

        <ProfileField
          label="Location"
          name="location"
          value={company.location}
          isEditing={isEditing}
          onChange={onChange}
        />
      </div>

      {/* Edit Actions */}
      {isEditing && (
        <ProfileActions onCancel={onCancel} />
      )}
    </form>
  );
}