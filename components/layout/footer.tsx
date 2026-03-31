"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";

interface ServiceItem {
  id: number;
  name: string;
}

interface FooterProps {
  services?: ServiceItem[];
}

export function Footer({ services = [] }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand & About */}
          <div className="md:col-span-1 flex flex-col gap-5">
            <Link href="/">
              <Image
                src="/images/logo_ar.png"
                alt="Herfa"
                width={120}
                height={40}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">{t("footer-about")}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-green-500 flex items-center justify-center transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
              </button>
              <button
                type="button"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-pink-500 flex items-center justify-center transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-sm" />
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faFacebook} className="text-sm" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-5">{t("footer-links")}</h3>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">
                {t("home-greeting")}
              </Link>
              <Link href="/search" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">
                {t("search-greeting")}
              </Link>
              <Link href="/auth/login" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">
                {t("login")}
              </Link>
              <Link href="/auth/sign-up" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">
                {t("sign-up")}
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-5">{t("all-services")}</h3>
            <div className="flex flex-col gap-3">
              {services.slice(0, 4).map((item) => (
                <Link
                  key={item.name}
                  href={`/search?service=${item.id}`}
                  className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  {t(item.name)}
                </Link>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-5">{t("locations")}</h3>
            <div className="flex flex-col gap-3">
              {(["north-gaza", "gaza", "central-governorate", "south-gaza"] as const).map((key) => (
                <p key={key} className="text-sm text-gray-400">{t(key)}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>{t("footer-copyright")}</span>
          <span className="text-indigo-400 font-medium">herfa.ps</span>
        </div>
      </div>
    </footer>
  );
}
