import { tutorData } from "@/data/tutorData";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-semibold text-ink">{tutorData.footer.note}</p>
        <p>
          {new Date().getFullYear()} {tutorData.site.name}. {tutorData.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
