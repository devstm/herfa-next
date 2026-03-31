"use client";

import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Modal } from "@/components/ui/modal";
import { FormInput, FormTextArea } from "@/components/ui/form-input";

interface WorkModalProps {
  visible: boolean;
  handelVisible: (v: boolean) => void;
  modalText: string;
  handelFinisher: (payload: any) => Promise<any>;
  addSuccessWork: (work: any) => void;
  initialValues?: {
    title?: string;
    content?: string;
    image?: { url: string }[];
  };
}

export function WorkModal({
  visible,
  handelVisible,
  modalText,
  handelFinisher,
  addSuccessWork,
  initialValues,
}: WorkModalProps) {
  const { t } = useTranslation();
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initialValues?.title || "");
  const [content, setContent] = useState(initialValues?.content || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(
    initialValues?.image?.[0]?.url || "",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title) e.title = t("title-required");
    if (!content) e.content = t("content-required");
    if (!imageFile && !imagePreview) e.image = t("image-required");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
    setErrors((err) => ({ ...err, image: "" }));
  };

  const handleOk = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const payload: any = { title, content };
      if (imageFile) {
        payload.image = [imageFile];
      } else {
        payload.image = initialValues?.image || [];
      }
      const data = await handelFinisher(payload);
      handelVisible(false);
      addSuccessWork(data.data);
      setTitle("");
      setContent("");
      setImageFile(null);
      setImagePreview("");
      toast.success(t("successfully-added"));
    } catch {
      toast.error(t("error-delete-message"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      title={modalText}
      okText={modalText}
      cancelText={t("cancel-button")}
      onOk={handleOk}
      onCancel={() => handelVisible(false)}
      loading={loading}
    >
      <div className="flex flex-col gap-4">
        <FormInput
          label={t("title-of-work")}
          placeholder={t("text-title")}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />
        <FormTextArea
          label={t("content-of-work")}
          placeholder={t("text-content")}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          error={errors.content}
        />

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">
            {t("image-of-work")}
          </span>
          <input
            ref={fileRef}
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={handleFileChange}
          />
          {imagePreview ? (
            <div className="relative w-full rounded-xl overflow-hidden border border-gray-200 h-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImageFile(null);
                  setImagePreview("");
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="absolute top-2 end-2 p-1 rounded-full bg-white/80 text-gray-600 hover:bg-white shadow-sm"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 w-full h-32 rounded-xl border-2 border-dashed border-gray-200 hover:border-indigo-400 text-gray-400 hover:text-indigo-500 transition-all"
            >
              <Upload size={20} />
              <span className="text-sm">{t("upload-image-of-work")}</span>
            </button>
          )}
          {errors.image && <p className="text-xs text-red-500">{errors.image}</p>}
        </div>
      </div>
    </Modal>
  );
}
