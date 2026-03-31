import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { SearchContainer } from "@/components/search/search-container";

type LocationItem = { id: number; city: string };
type ServiceItem = { id: number; name: string };

async function getHomeData(): Promise<{
  locations: LocationItem[];
  services: ServiceItem[];
}> {
  try {
    const apiUrl = process.env.API_URL ?? "http://localhost:3030";
    const res = await fetch(`${apiUrl}/api/v1/`, { next: { revalidate: 3600 } });
    if (!res.ok) return { locations: [], services: [] };
    const json = await res.json();
    return {
      locations: json.data?.location ?? [],
      services: json.data?.services ?? [],
    };
  } catch {
    return { locations: [], services: [] };
  }
}

export default async function SearchPage() {
  const { locations, services } = await getHomeData();

  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-40">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
        </div>
      }
    >
      <SearchContainer locations={locations} services={services} />
    </Suspense>
  );
}
