"use client";

import {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { FormInput } from "@/components/ui/form-input";
import { Select } from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";

type LocationItem = { id: number; city: string };
type ServiceItem = { id: number; name: string };

export interface ServicesFormHandle {
  submit: () => Promise<Record<string, unknown>>;
}

interface ServicesFormProps {
  secondForm?: Record<string, any>;
  isModal?: boolean;
  onFinish?: (values: Record<string, unknown>) => void;
}

const ServicesForm = forwardRef<ServicesFormHandle, ServicesFormProps>(
  function ServicesForm({ secondForm, isModal, onFinish }, ref) {
    const { t } = useTranslation();

    const [locations, setLocations] = useState<LocationItem[]>([]);
    const [services, setServices] = useState<ServiceItem[]>([]);
    const [subServices, setSubServices] = useState<ServiceItem[]>([]);

    const [values, setValues] = useState<Record<string, any>>({
      phone: secondForm?.phone || "",
      whatsapp: secondForm?.whatsapp || "",
      mainServiceId:
        secondForm?.mainServiceId || secondForm?.main_service?.id || "",
      subservice: secondForm?.subservice || [],
      locationId:
        secondForm?.locationId || secondForm?.location?.id || "",
      description: secondForm?.description || "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [phoneError, setPhoneError] = useState("");

    const set = (key: string, val: unknown) =>
      setValues((v) => ({ ...v, [key]: val }));

    // Fetch locations + services on mount
    useEffect(() => {
      fetch("/api/v1/")
        .then((r) => r.json())
        .then((data) => {
          setLocations(data.data?.location ?? []);
          setServices(data.data?.services ?? []);
        })
        .catch(() => {});
    }, []);

    // Fetch sub-services when main service changes
    useEffect(() => {
      if (!values.mainServiceId) return;
      fetch(`/api/v1/subservices/${values.mainServiceId}`)
        .then((r) => r.json())
        .then((data) => setSubServices(Array.isArray(data) ? data : []))
        .catch(() => setSubServices([]));
    }, [values.mainServiceId]);

    const checkPhone = async (e: React.FocusEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setPhoneError("");
      if (!value || value.length !== 10) {
        if (value) setPhoneError(t("invalid-phone"));
        return;
      }
      try {
        const res = await fetch("/api/v1/checkphone", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: value }),
        });
        if (!res.ok) {
          const data = await res.json();
          const { msg } = data;
          if (msg?.includes("empty")) setPhoneError(t("required-phone"));
          else if (msg?.includes("valid phone")) setPhoneError(t("invalid-phone"));
          else setPhoneError(t("phone-exists"));
        }
      } catch {
        toast.warning(t("error-message"));
      }
    };

    const validate = () => {
      const e: Record<string, string> = {};
      if (!values.phone) e.phone = t("required-phone");
      else if (!/^\d{10}$/.test(values.phone)) e.phone = t("invalid-phone");
      if (!values.whatsapp) e.whatsapp = t("required-whatsapp");
      else if (!/^\d{14}$/.test(values.whatsapp))
        e.whatsapp = t("invalid-whatsapp");
      if (!values.mainServiceId) e.mainServiceId = t("required-service");
      if (!values.locationId) e.locationId = t("required-location");
      setErrors(e);
      return Object.keys(e).length === 0 && !phoneError;
    };

    useImperativeHandle(ref, () => ({
      submit: () => {
        if (!validate()) return Promise.reject(new Error("Validation failed"));
        return Promise.resolve(values);
      },
    }));

    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!validate()) return;
          if (onFinish) onFinish(values);
        }}
        className="flex flex-col gap-4"
        noValidate
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label={t("phone-number")}
            type="tel"
            placeholder={t("phone-number")}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={checkPhone}
            error={errors.phone || phoneError}
          />
          <FormInput
            label={t("whats-app")}
            type="tel"
            placeholder={t("whats-app-placeholder")}
            value={values.whatsapp}
            onChange={(e) => set("whatsapp", e.target.value)}
            error={errors.whatsapp}
          />
        </div>

        <Select
          label={t("services-category")}
          placeholder={t("service")}
          options={services.map((s) => ({ value: s.id, label: t(s.name) }))}
          value={values.mainServiceId}
          onChange={(val) => {
            set("mainServiceId", val);
            set("subservice", []);
          }}
          error={errors.mainServiceId}
        />

        <MultiSelect
          label={t("services")}
          placeholder={t("subService")}
          options={subServices.map((s) => ({ value: s.id, label: t(s.name) }))}
          value={values.subservice}
          onChange={(val) => set("subservice", val)}
          disabled={!values.mainServiceId}
        />

        <Select
          label={t("location")}
          placeholder={t("home-search-specific-location")}
          options={locations.map((l) => ({ value: l.id, label: t(l.city) }))}
          value={values.locationId}
          onChange={(val) => set("locationId", val)}
          error={errors.locationId}
        />

        <FormInput
          label={t("biography")}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
        />

        {!isModal && (
          <button
            type="submit"
            className="w-full py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all"
          >
            {t("create-account-button")}
          </button>
        )}
      </form>
    );
  },
);

export default ServicesForm;
