
"use client";

import { useMemo, useState } from "react";

import UsersHeader from "./_usersCom/UsersHeader/UsersHeader";
import UsersFilters from "./_usersCom/UsersFilters/UsersFilters";
import UsersTable from "./_usersCom/UsersTable/UsersTable";
import UserDetailsModal from "./_usersCom/UserDetailsModal/UserDetailsModal";

// Temporary Demo Data
const initialUsers = [
  {
    id: 1,
    name: "Ahmed Hassan",
    initial: "A",
    email: "ahmed@example.com",
    major: "Frontend Developer",
    status: "Active",
    location: "Gaza, Palestine",
    joinedAt: "2024-02-10",
  },
  {
    id: 2,
    name: "Layla Ibrahim",
    initial: "L",
    email: "layla@example.com",
    major: "Data Analyst",
    status: "Suspended",
    location: "Deir Al-Balah, Palestine",
    joinedAt: "2024-02-09",
  },
  {
    id: 3,
    name: "Mohammed Khalil",
    initial: "M",
    email: "mohammed@example.com",
    major: "Full Stack Developer",
    status: "Active",
    location: "Khan Younis, Palestine",
    joinedAt: "2024-02-08",
  },
  {
    id: 4,
    name: "Omar Youssef",
    initial: "O",
    email: "omar@example.com",
    major: "Backend Developer",
    status: "Active",
    location: "Gaza, Palestine",
    joinedAt: "2024-02-07",
  },
  {
    id: 5,
    name: "Sara Ali",
    initial: "S",
    email: "sara@example.com",
    major: "UI/UX Designer",
    status: "Active",
    location: "Nablus, Palestine",
    joinedAt: "2024-02-06",
  },
];

export default function UsersManagementPage() {

  const [users, setUsers] = useState(initialUsers);

  // Search
  const [search, setSearch] = useState("");

  // Filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [majorFilter, setMajorFilter] = useState("all");

  // Sorting
  const [sortBy, setSortBy] = useState("name");

  // Selected User
  const [selectedUser, setSelectedUser] = useState(null);

  // Filter and Sort Users
  const filteredUsers = useMemo(() => {

    let result = [...users];

    // Search by name or major
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((user) =>
        user.name.toLowerCase().includes(query) ||
        user.major.toLowerCase().includes(query)
      );
    }

    // Status Filter
    if (statusFilter !== "all") {
      result = result.filter(
        (user) => user.status === statusFilter
      );
    }

    // Major Filter
    if (majorFilter !== "all") {
      result = result.filter(
        (user) => user.major === majorFilter
      );
    }

    // Sorting
    if (sortBy === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "newest") {
      result.sort((a, b) =>
        new Date(b.joinedAt) - new Date(a.joinedAt)
      );
    }

    if (sortBy === "oldest") {
      result.sort((a, b) =>
        new Date(a.joinedAt) - new Date(b.joinedAt)
      );
    }

    return result;

  }, [users, search, statusFilter, majorFilter, sortBy]);

  // Toggle User Status
  const handleToggleStatus = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Suspended"
                  : "Active",
            }
          : user
      )
    );
  };

  // Delete User
  const handleDeleteUser = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );

    if (selectedUser?.id === id) {
      setSelectedUser(null);
    }
  };

  return (
    <div className="min-h-full bg-[#F7F8FC]">

      <div className="mx-auto max-w-[1600px] px-6 py-10 lg:px-10">

        {/* Header */}
        <UsersHeader />

        {/* Filters */}
        <UsersFilters
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          majorFilter={majorFilter}
          setMajorFilter={setMajorFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Users Table */}
        <UsersTable
          users={filteredUsers}
          onView={setSelectedUser}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteUser}
        />

      </div>

      {/* User Details */}
      <UserDetailsModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

    </div>
  );
}
