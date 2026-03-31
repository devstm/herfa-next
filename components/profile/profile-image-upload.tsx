"use client";

import { useRef } from "react";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

interface ProfileImageUploadProps {
  userId: number;
  setImage: (url: string) => void;
}

export function ProfileImageUpload({
  userId,
  setImage,
}: ProfileImageUploadProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.addEventListener("load", () => resolve(reader.result as string));
      reader.readAsDataURL(file);
    });

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imgUrl = await getBase64(file);
      const res = await fetch(`/api/v1/providers/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileImg: { thumbUrl: imgUrl, name: file.name },
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setImage(data.data);
    } catch {
      toast.error(t("error-heading"));
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/png, image/jpeg"
        className="hidden"
        onChange={handleChange}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all hover:scale-110"
        title={t("edit-profile")}
      >
        <Camera size={14} />
      </button>
    </>
  );
}
