"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { WorkModal } from "./work-modal";

export type WorkItem = {
  id: number;
  title: string;
  content: string;
  image: string;
  userId: number;
};

interface WorkCardProps {
  work: WorkItem;
  isAuth: boolean;
  updateWork: (id: number, work: any) => void;
  deleteWork: (id: number) => void;
}

export function WorkCard({
  work,
  isAuth,
  updateWork,
  deleteWork,
}: WorkCardProps) {
  const { t } = useTranslation();
  const [isClickEdit, setIsClickEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/v1/work/${work.id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.msg === "work deleted successfully")
        toast.success(t("successfully-delete"));
      deleteWork(work.id);
    } catch {
      toast.error(t("error-delete-message"));
    }
    setConfirmDelete(false);
  };

  const handleEdit = async (values: any) => {
    const formData = new FormData();
    formData.append("id", String(work.id));
    formData.append("title", values.title);
    formData.append("content", values.content);
    if (values.image?.[0] instanceof File) {
      formData.append("image", values.image[0]);
    }
    const res = await fetch("/api/v1/work/", {
      method: "PATCH",
      body: formData,
    });
    if (!res.ok) throw new Error();
    return res.json();
  };

  const fileList = [{ url: work.image }];

  return (
    <>
      <div className="glass-card overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-300 group">
        <div className="relative h-44 overflow-hidden bg-gray-50">
          <Image
            src={work.image}
            alt={work.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
          />
          {isAuth && (
            <div className="absolute top-2 end-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => setIsClickEdit(true)}
                className="p-1.5 rounded-lg bg-white/90 text-indigo-600 hover:bg-indigo-50 shadow-sm transition-all"
              >
                <Pencil size={13} />
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 rounded-lg bg-white/90 text-red-500 hover:bg-red-50 shadow-sm transition-all"
              >
                <Trash2 size={13} />
              </button>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-1 truncate">
            {work.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2">{work.content}</p>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setConfirmDelete(false)}
            role="button"
            tabIndex={-1}
            onKeyDown={(e) => e.key === "Escape" && setConfirmDelete(false)}
            aria-label="Close"
          />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
            <h3 className="font-semibold text-gray-800 mb-2">
              {t("delete-message-1")}
            </h3>
            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
              >
                {t("cancel-button")}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium"
              >
                {t("ok-button")}
              </button>
            </div>
          </div>
        </div>
      )}

      <WorkModal
        visible={isClickEdit}
        handelVisible={setIsClickEdit}
        initialValues={{ title: work.title, content: work.content, image: fileList }}
        modalText={t("edit-header")}
        handelFinisher={handleEdit}
        addSuccessWork={(edited) => updateWork(work.id, edited)}
      />
    </>
  );
}
