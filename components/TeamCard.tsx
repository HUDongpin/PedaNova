import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

function getPortraitCropClass(photo: string) {
  if (photo.includes("dr-cao-yuan-profile")) {
    return "object-[center_36%]";
  }

  if (photo.includes("dr-kang-xia-profile")) {
    return "object-[center_18%]";
  }

  if (photo.includes("dr-wu-yajun-profile")) {
    return "object-[center_24%]";
  }

  if (photo.includes("scott-baird")) {
    return "object-[center_36%]";
  }

  if (photo.includes("john-ramo-profile")) {
    return "object-[center_18%]";
  }

  if (photo.includes("yu-jianxing-profile")) {
    return "object-[center_14%]";
  }

  if (photo.includes("professor-cai-zhiqiang")) {
    return "object-[center_10%]";
  }

  if (photo.includes("dr-li-jun")) {
    return "-translate-x-[6%] scale-[1.08] object-[center_10%]";
  }

  return "object-center";
}

export function TeamCard({
  name,
  role,
  photo,
  bio,
  bioMore,
  link,
  linkLabel,
  secondaryLink,
  secondaryLinkLabel,
  variant = "default"
}: {
  name: string;
  role: string;
  photo: string;
  bio: string;
  bioMore?: string;
  link?: string;
  linkLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  variant?: "default" | "team" | "advisor";
}) {
  const isTeamMember = variant === "team";
  const usesLargeBio = variant === "team" || variant === "advisor";

  return (
    <GlassCard className="h-full rounded-[1.5rem] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-6">
      <div
        className={`relative mb-5 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900 ${
          isTeamMember ? "aspect-[4/3]" : "h-40 sm:h-44"
        }`}
      >
        <Image
          src={photo}
          alt={`${name} portrait`}
          fill
          className={`object-cover ${getPortraitCropClass(photo)}`}
          sizes={
            isTeamMember
              ? "(min-width: 1024px) 304px, (min-width: 640px) calc(100vw - 96px), calc(100vw - 72px)"
              : "(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
          }
        />
      </div>
      <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-skybrand">{role}</p>
      <h3 className="mt-2 text-xl font-black text-slate-950 dark:text-white sm:text-[1.35rem]">{name}</h3>
      <p
        className={`mt-3 text-slate-600 dark:text-slate-300 ${
          usesLargeBio ? "text-base leading-7" : "text-sm leading-6"
        }`}
      >
        {bio}
      </p>
      {bioMore ? (
        <p
          className={`mt-3 text-slate-600 dark:text-slate-300 ${
            usesLargeBio ? "text-base leading-7" : "text-sm leading-6"
          }`}
        >
          {bioMore}
        </p>
      ) : null}
      {link && linkLabel ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-4 inline-block rounded-full text-sm font-bold text-sky-700 transition hover:text-sky-900 dark:text-skybrand dark:hover:text-white"
        >
          {linkLabel}
          <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4 align-[-2px]" />
        </a>
      ) : null}
      {secondaryLink && secondaryLinkLabel ? (
        <a
          href={secondaryLink}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-2 inline-block rounded-full text-sm font-bold text-sky-700 transition hover:text-sky-900 dark:text-skybrand dark:hover:text-white"
        >
          {secondaryLinkLabel}
          <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4 align-[-2px]" />
        </a>
      ) : null}
    </GlassCard>
  );
}
