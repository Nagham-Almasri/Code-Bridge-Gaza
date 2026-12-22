
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FiArchive, FiRefreshCw } from "react-icons/fi";
import { updateCourseStatus } from "@/app/apis/courses/updateCourseStatus.action";
import { unwrapAction } from "@/utilities/actionResult";

export default function CourseStatusBtn({ id, status }) {
  const queryClient = useQueryClient();

  const newStatus = status === "active" ? "archived" : "active";

  const { mutate, isPending } = useMutation({
    mutationFn: () => unwrapAction(updateCourseStatus)(id, newStatus),

    onSuccess: () => {
      toast.success(
        newStatus === "active"
          ? "Course activated successfully!"
          : "Course archived successfully!"
      );

      queryClient.invalidateQueries({
        queryKey: ["adminCourses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courseDetails", id],
      });
    },

    onError: (error) => {
      toast.error(error.message || "Failed to update course status");
    },
  });

  return (
    <button
      type="button"
      onClick={() => mutate()}
      disabled={isPending}
      title={newStatus === "archived" ? "Archive course" : "Activate course"}
      className={`rounded-lg p-2 transition disabled:cursor-not-allowed disabled:opacity-50 ${
        newStatus === "archived"
          ? "text-slate-500 hover:bg-orange-50 hover:text-orange-600"
          : "text-slate-500 hover:bg-emerald-50 hover:text-emerald-600"
      }`}
    >
      {newStatus === "archived" ? <FiArchive /> : <FiRefreshCw />}
    </button>
  );
}
