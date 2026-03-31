"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal } from "@/components/ui/modal";
import { StarRating } from "@/components/ui/star-rating";
import { FormInput, FormTextArea } from "@/components/ui/form-input";

interface ReviewFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onCreate: (values: {
    userId: number;
    rate: number;
    content: string;
    phone: number;
  }) => void;
  userId: number;
}

export function ReviewFormModal({
  visible,
  onCancel,
  onCreate,
  userId,
}: ReviewFormModalProps) {
  const { t } = useTranslation();
  const [rate, setRate] = useState(3.5);
  const [content, setContent] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ content?: string; phone?: string }>(
    {},
  );

  const validate = () => {
    const e: { content?: string; phone?: string } = {};
    if (!content) e.content = t("write-review");
    if (!phone) e.phone = t("add-phoneNumber");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleOk = () => {
    if (!validate()) return;
    onCreate({ userId, rate, content, phone: Number(phone) });
    setRate(3.5);
    setContent("");
    setPhone("");
    setErrors({});
  };

  return (
    <Modal
      visible={visible}
      title={t("review")}
      okText={t("ok")}
      cancelText={t("Cancel")}
      onOk={handleOk}
      onCancel={() => {
        setErrors({});
        onCancel();
      }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">{t("review")}</span>
          <StarRating value={rate} onChange={setRate} allowHalf size="lg" />
        </div>
        <FormTextArea
          label={t("add-review")}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          error={errors.content}
        />
        <FormInput
          label={t("Phone-Number")}
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
        />
      </div>
    </Modal>
  );
}
