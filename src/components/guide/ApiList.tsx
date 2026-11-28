import { ExternalLink } from "lucide-react";
import { API_LIBRARY_URL, GOOGLE_APIS } from "@/constants";

export function ApiList() {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {GOOGLE_APIS.map((api) => (
        <li key={api.serviceId}>
          <a
            href={`${API_LIBRARY_URL}/${api.serviceId}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/50 px-4 py-3 font-bold text-sm transition-colors hover:border-primary/40 hover:bg-secondary"
          >
            {api.name}
            <span className="flex shrink-0 items-center gap-1 text-primary text-xs">
              Enable
              <ExternalLink className="size-3.5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
