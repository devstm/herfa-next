"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Briefcase, Pencil, Star } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWhatsapp,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { StarRating } from "@/components/ui/star-rating";
import { HerfaBadge } from "@/components/ui/herfa-badge";
import { HerfaButton } from "@/components/ui/herfa-button";
import { ProfileImageUpload } from "./profile-image-upload";
import { ReviewFormModal } from "./review-form-modal";
import { EditUserModal } from "./edit-user-modal";

export type UserProfile = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  whatsapp: string;
  description: string;
  image: string;
  facebook_link: string;
  instagram_link: string;
  locationId: number;
  location: { id: number; city: string };
  main_service: { id: number; name: string };
  services: { id: number; name: string; mainServiceId: number }[];
};

export type ReviewItem = {
  rate: number;
  content: string;
  userId: number;
};

interface UserInfoCardProps {
  user: UserProfile;
  image: string;
  setImage: (url: string) => void;
  totalReviews: number;
  isAuth: boolean;
  onReviewAdded: (review: ReviewItem) => void;
  canReview: boolean;
}

export function UserInfoCard({
  user,
  image,
  setImage,
  totalReviews,
  isAuth,
  onReviewAdded,
  canReview,
}: UserInfoCardProps) {
  const { t } = useTranslation();
  const [reviewVisible, setReviewVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);

  const handleCreateReview = async (values: {
    userId: number;
    rate: number;
    content: string;
    phone: number;
  }) => {
    try {
      setReviewVisible(false);
      const res = await fetch("/api/v1/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json();
        if (res.status === 400) toast.error(t("review-exists"));
        else toast.error(t("server-error"));
        return;
      }
      const data = await res.json();
      onReviewAdded(data.data);
      toast.success(t("review-message"));
    } catch {
      toast.error(t("server-error"));
    }
  };

  const handleEdit = async (values: Record<string, unknown>) => {
    try {
      const res = await fetch(`/api/v1/provider/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) toast.error(t("edit-error"));
      else toast.success(t("edit-message"));
    } catch {
      toast.error(t("server-error"));
    }
  };

  const subservice = user.services?.map((s) => s.id) ?? [];
  const initEditValues = { ...user, subservice };

  return (
    <div className="glass-card overflow-hidden">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-600 relative">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_50%,white,transparent)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_80%_20%,white,transparent)]" />
        {isAuth && (
          <button
            type="button"
            onClick={() => setEditVisible(true)}
            className="absolute top-3 end-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white backdrop-blur-sm transition-colors"
          >
            <Pencil size={14} />
          </button>
        )}
      </div>

      <div className="px-5 pb-5">
        {/* Avatar + action row */}
        <div className="flex items-end justify-between -mt-12 mb-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full ring-4 ring-white shadow-md overflow-hidden bg-gray-100">
              <Image
                src={image || "/images/profile.svg"}
                alt={`${user.first_name} ${user.last_name}`}
                width={96}
                height={96}
                className="w-full h-full object-cover"
                unoptimized={!!image}
              />
            </div>
            {isAuth && (
              <div className="absolute -bottom-1 -end-1">
                <ProfileImageUpload userId={user.id} setImage={setImage} />
              </div>
            )}
          </div>

          {!isAuth && (
            <div className="flex gap-2 pb-1">
              <a
                href={`https://wa.me/${user.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#25d366] hover:bg-[#1da851] text-white text-sm font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                {t("contactMe")}
              </a>
              {canReview && (
                <HerfaButton
                  variant="outline"
                  size="sm"
                  onClick={() => setReviewVisible(true)}
                >
                  <Star size={14} />
                  {t("review")}
                </HerfaButton>
              )}
            </div>
          )}
        </div>

        {/* Name */}
        <h2 className="text-xl font-bold text-gray-900">
          {user.first_name} {user.last_name}
        </h2>

        {/* Main service */}
        <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
          <Briefcase size={13} className="text-gray-400 shrink-0" />
          <Link
            href={`/search?service=${user.main_service.id}`}
            className="hover:text-indigo-600 hover:underline"
          >
            {t(user.main_service.name)}
          </Link>
        </div>

        {/* Sub-services */}
        {user.services?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {user.services.map((service) => (
              <HerfaBadge key={service.id} variant="gray">
                {t(service.name)}
              </HerfaBadge>
            ))}
          </div>
        )}

        {/* Description */}
        {user.description && (
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            {user.description}
          </p>
        )}

        {/* Location + rating */}
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <Link
            href={`/search?location=${user.location.id}`}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 hover:underline"
          >
            <MapPin size={13} />
            {t(user.location.city)}
          </Link>
          <StarRating value={totalReviews} disabled allowHalf size="sm" />
        </div>

        {/* Contact */}
        <div className="border-t border-gray-100 mt-4 pt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={`mailto:${user.email}`}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <Mail size={13} className="shrink-0" />
            <span className="truncate max-w-[180px]">{user.email}</span>
          </a>
          <span className="flex items-center gap-1.5 text-sm text-gray-500">
            <Phone size={13} className="shrink-0" />
            {user.phone}
          </span>
          {(user.instagram_link || user.facebook_link) && (
            <div className="flex gap-2 ms-auto">
              {user.instagram_link && (
                <a
                  href={user.instagram_link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white hover:shadow-md hover:-translate-y-0.5 transition-all text-sm"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              )}
              {user.facebook_link && (
                <a
                  href={user.facebook_link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all text-sm"
                >
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <ReviewFormModal
        visible={reviewVisible}
        onCreate={handleCreateReview}
        onCancel={() => setReviewVisible(false)}
        userId={user.id}
      />
      <EditUserModal
        visible={editVisible}
        onCancel={() => setEditVisible(false)}
        onEdit={handleEdit}
        initValues={initEditValues}
      />
    </div>
  );
}
