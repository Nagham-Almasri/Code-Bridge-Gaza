"use client";

import { useState } from "react";
import ProfileHeader from "./_CompanyProfileComp/ProfileHeader/ProfileHeader";
import ProfileTitle from "./_CompanyProfileComp/ProfileTitle/ProfileTitle";
import CompanyProfileCard from "./_CompanyProfileComp/CompanyProfileCard/CompanyProfileCard";

const initialCompany = {
  name: "Tech Solutions",
  email: "company@example.com",
  description:
    "A technology company focused on software development, digital solutions, and creating career opportunities for talented developers.",
  phone: "+970 59 000 0000",
  location: "Gaza, Palestine",
};

export default function CompanyProfilePage() {
  const [company, setCompany] = useState(initialCompany);

  const [formData, setFormData] = useState(initialCompany);

  const [isEditing, setIsEditing] = useState(false);

  // Start editing
  const handleEdit = () => {
    setFormData({ ...company });
    setIsEditing(true);
  };

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save changes locally
  const handleSave = (e) => {
    e.preventDefault();

    setCompany({ ...formData });
    setIsEditing(false);
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData({ ...company });
    setIsEditing(false);
  };

  return (
    <div className="min-h-full bg-[#F6F8FC]">
      <ProfileHeader />

      <div className="mx-auto w-full max-w-[1600px] space-y-8 px-5 py-8 md:px-8 lg:px-10">
        <ProfileTitle
          isEditing={isEditing}
          onEdit={handleEdit}
        />

        <CompanyProfileCard
          company={isEditing ? formData : company}
          isEditing={isEditing}
          onChange={handleChange}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}