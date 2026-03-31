"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { UserCircle, Briefcase } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { FormInput, FormTextArea } from "@/components/ui/form-input";
import { Select } from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";
import { HerfaButton } from "@/components/ui/herfa-button";

interface CreateProfilePageProps {
  userEmail: string;
}

type ServiceItem = { id: number; name: string };
type LocationItem = { id: number; city: string };
type SubServiceItem = { id: number; name: string };

// Palestinian mobile numbers: 10 digits starting with 0 (e.g. 0599123456)
// WhatsApp derived as: "00" + countryCode + phone.slice(1) → e.g. "00972599123456" (14 digits)
const COUNTRY_CODES = [
  { label: "+972", value: "972" },
  { label: "+970", value: "970" },
];

export function CreateProfilePage({ userEmail }: CreateProfilePageProps) {
  const { t } = useTranslation();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [subServices, setSubServices] = useState<SubServiceItem[]>([]);

  const [countryCode, setCountryCode] = useState("972");

  const [values, setValues] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    mainServiceId: "" as string | number,
    subservice: [] as number[],
    locationId: "" as string | number,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch services & locations on mount
  useEffect(() => {
    fetch("/api/v1/")
      .then((r) => r.json())
      .then((json) => {
        setServices(json.data?.services ?? []);
        setLocations(json.data?.location ?? []);
      })
      .catch(() => {});
  }, []);

  // Fetch sub-services when main service changes
  useEffect(() => {
    if (!values.mainServiceId) return;
    setSubServices([]);
    fetch(`/api/v1/subservices/${values.mainServiceId}`)
      .then((r) => r.json())
      .then((json) => setSubServices(json.data ?? []))
      .catch(() => {});
  }, [values.mainServiceId]);

  const set = (key: string, val: unknown) =>
    setValues((v) => ({ ...v, [key]: val }));

  const clearError = (key: string) =>
    setErrors((e) => { const next = { ...e }; delete next[key]; return next; });

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!values.first_name) e.first_name = t("required-firstName");
    if (!values.last_name) e.last_name = t("required-lastName");
    if (!values.phone) e.phone = t("required-phone");
    else if (!/^\d{10}$/.test(values.phone)) e.phone = t("invalid-phone");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!values.mainServiceId) e.mainServiceId = t("required-service");
    if (!values.locationId) e.locationId = t("required-location");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep1()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/checkphone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: values.phone }),
      });

      if (!res.ok) {
        const json = await res.json();
        setErrors((e) => ({ ...e, phone: json.msg ?? t("phone-exists") }));
        return;
      }

      setStep(1);
    } catch {
      toast.error(t("error-message"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/profile/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          email: userEmail,
          // derive whatsapp from selected country code + local digits (strip leading 0)
          whatsapp: "00" + countryCode + values.phone.slice(1),
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        toast.error(json.msg ?? t("error-message"));
        setIsSubmitting(false);
        return;
      }

      const { id } = json.data;

      // Store the backend numeric ID in Supabase user metadata
      const supabase = createClient();
      await supabase.auth.updateUser({ data: { backend_id: id } });

      toast.success(t("profile-created"));
      router.push(`/user/${id}`);
    } catch {
      toast.error(t("error-message"));
      setIsSubmitting(false);
    }
  };

  const steps = [t("personal-information"), t("services-information")];

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/40">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-indigo-100/50 border border-white/60 overflow-hidden">

          {/* Coloured top bar */}
          <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${(step + 1) / steps.length * 100}%`, transition: "width 0.4s ease" }} />

          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
                <UserCircle size={30} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{t("create-profile-title")}</h1>
              <p className="text-sm text-gray-400 mt-1">{t("create-profile-subtitle")}</p>
            </div>

            {/* Step indicator */}
            <div className="flex items-center mb-8">
              {steps.map((label, i) => (
                <div key={i} className="flex-1 flex flex-col items-center relative">
                  {/* connector line */}
                  {i < steps.length - 1 && (
                    <div className="absolute top-4 start-1/2 w-full h-0.5 -z-0">
                      <div className="h-full bg-gray-100" />
                      <div
                        className="absolute inset-0 bg-indigo-500 transition-all duration-500"
                        style={{ width: step > i ? "100%" : "0%" }}
                      />
                    </div>
                  )}
                  {/* circle */}
                  <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                    i < step
                      ? "bg-indigo-500 border-indigo-500 text-white"
                      : i === step
                        ? "bg-white border-indigo-500 text-indigo-600"
                        : "bg-white border-gray-200 text-gray-300"
                  }`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <p className={`text-xs mt-2 font-medium transition-colors ${
                    i === step ? "text-indigo-600" : i < step ? "text-indigo-400" : "text-gray-300"
                  }`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Step 1 */}
            {step === 0 ? (
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    label={t("First Name")}
                    value={values.first_name}
                    onChange={(e) => { set("first_name", e.target.value); clearError("first_name"); }}
                    error={errors.first_name}
                  />
                  <FormInput
                    label={t("Last Name")}
                    value={values.last_name}
                    onChange={(e) => { set("last_name", e.target.value); clearError("last_name"); }}
                    error={errors.last_name}
                  />
                </div>

                {/* Phone with country code */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">{t("phone-number")}</label>
                  <div className={`flex rounded-lg border overflow-hidden transition-all duration-200 focus-within:ring-2 ${
                    errors.phone
                      ? "border-red-400 focus-within:ring-red-500/20 focus-within:border-red-500"
                      : "border-gray-200 focus-within:ring-indigo-500/20 focus-within:border-indigo-500"
                  }`}>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="px-3 py-2.5 bg-gray-50 text-gray-600 text-sm font-medium border-e border-gray-200 outline-none cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      placeholder="0599 000 000"
                      value={values.phone}
                      onChange={(e) => { set("phone", e.target.value); clearError("phone"); }}
                      className="flex-1 px-3 py-2.5 bg-white/80 text-gray-800 text-sm outline-none"
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>

                <HerfaButton
                  type="button"
                  variant="primary"
                  size="lg"
                  className="w-full mt-1"
                  onClick={handleNext}
                  loading={isSubmitting}
                >
                  {t("Next")} →
                </HerfaButton>
              </div>
            ) : (
              /* Step 2 */
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <Select
                  label={t("services-category")}
                  placeholder={t("service")}
                  options={services.map((s) => ({ value: s.id, label: t(s.name) }))}
                  value={values.mainServiceId}
                  onChange={(val) => {
                    set("mainServiceId", val);
                    set("subservice", []);
                    clearError("mainServiceId");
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
                  onChange={(val) => { set("locationId", val); clearError("locationId"); }}
                  error={errors.locationId}
                />
                <FormTextArea
                  label={t("biography")}
                  placeholder={t("biography")}
                  value={values.description}
                  onChange={(e) => set("description", e.target.value)}
                />
                <div className="flex gap-3 mt-1">
                  <HerfaButton
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={() => setStep(0)}
                  >
                    ← {t("previous-button")}
                  </HerfaButton>
                  <HerfaButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    loading={isSubmitting}
                    icon={<Briefcase size={15} />}
                  >
                    {t("create-account-button")}
                  </HerfaButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
