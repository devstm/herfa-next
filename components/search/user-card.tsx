"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { StarRating } from "@/components/ui/star-rating";
import { Badge } from "@/components/ui/badge";

export type UserData = {
  id: number;
  avgRating: number;
  description: string;
  first_name: string;
  last_name: string;
  phone: string;
  image: string;
  location: { id: number; city: string };
  main_service: { id: number; name: string };
};

export function UserCard({ user }: { user: UserData }) {
  const {
    first_name: firstName,
    last_name: lastName,
    phone,
    description,
    image,
    avgRating,
    main_service: mainService,
    location,
  } = user;
  const { t } = useTranslation();

  return (
    <div className="glass-card p-5 hover:shadow-hover hover:-translate-y-1 transition-all duration-300">
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <Image
            src={image || "/images/profile.svg"}
            alt={`${firstName} ${lastName}`}
            width={64}
            height={64}
            className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100 shadow-sm"
            unoptimized={!!image}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <Link
              href={`/user/${user.id}`}
              className="text-base font-bold text-gray-800 hover:text-indigo-600 transition-colors truncate"
            >
              {firstName} {lastName}
            </Link>
            <StarRating value={avgRating} disabled allowHalf size="sm" />
          </div>

          <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
            {location?.city && (
              <span className="flex items-center gap-1">
                <MapPin size={11} />
                {t(location.city)}
              </span>
            )}
            {phone && (
              <span className="flex items-center gap-1">
                <Phone size={11} />
                {phone}
              </span>
            )}
          </div>

          <div className="mt-2">
            <Badge>{t(mainService.name)}</Badge>
          </div>

          {description && (
            <p className="text-xs text-gray-500 mt-2 line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
