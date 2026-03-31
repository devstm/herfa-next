"use client";

import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import ServicesForm, { type ServicesFormHandle } from "./services-form";

interface EditUserModalProps {
  visible: boolean;
  onCancel: () => void;
  onEdit: (values: Record<string, unknown>) => void;
  initValues: Record<string, any>;
}

export function EditUserModal({
  visible,
  onCancel,
  onEdit,
  initValues,
}: EditUserModalProps) {
  const { t } = useTranslation();
  const formRef = useRef<ServicesFormHandle>(null);

  const onOk = async () => {
    try {
      const values = await formRef.current?.submit();
      if (values) onEdit(values);
      onCancel();
    } catch {
      toast.warning(t("error-message"));
    }
  };

  return (
    <Modal
      visible={visible}
      title={t("edit-button")}
      okText={t("edit-button")}
      cancelText={t("Cancel")}
      onOk={onOk}
      onCancel={onCancel}
      size="lg"
    >
      <ServicesForm ref={formRef} secondForm={initValues} isModal />
    </Modal>
  );
}
