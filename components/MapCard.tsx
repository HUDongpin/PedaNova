import { GlassCard } from "@/components/GlassCard";

export function MapCard({ title, address }: { title: string; address: string }) {
  const encodedAddress = encodeURIComponent(address);
  const src = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  return (
    <GlassCard className="mx-auto max-w-4xl overflow-hidden p-0">
      <div className="border-b border-slate-200/60 p-5 dark:border-slate-700/60 sm:p-6">
        <h2 className="text-2xl font-black text-slate-950 dark:text-white">{title}</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{address}</p>
      </div>
      <div className="h-56 w-full overflow-hidden sm:h-60 lg:h-64">
        <iframe
          title={title}
          src={src}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      {/* If you later prefer the Google Maps JavaScript API, insert your API key and map component here. */}
    </GlassCard>
  );
}
