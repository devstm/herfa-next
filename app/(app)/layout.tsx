import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { NoProfileBanner } from "@/components/profile/no-profile-banner";

interface ServiceItem {
  id: number;
  name: string;
}

async function getServices(): Promise<ServiceItem[]> {
  try {
    const apiUrl = process.env.API_URL ?? "http://localhost:3030";
    const res = await fetch(`${apiUrl}/api/v1/`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data?.services ?? [];
  } catch {
    return [];
  }
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const services = await getServices();

  return (
    <>
      <Navbar />
      <NoProfileBanner />
      <main>{children}</main>
      <Footer services={services} />
    </>
  );
}
