import { WelcomeSearch } from "@/components/home/welcome-search";
import { HowItWorks } from "@/components/home/how-it-works";
import { MainServices } from "@/components/home/main-services";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { PopularLocations } from "@/components/home/popular-locations";
import { SearchByName } from "@/components/home/search-by-name";
import { JoinUs } from "@/components/home/join-us";

interface HomeData {
  location: { id: number; city: string }[];
  services: { id: number; name: string }[];
  users: { id: number; first_name: string; last_name: string }[];
}

async function getHomeData(): Promise<HomeData> {
  try {
    const apiUrl = process.env.API_URL ?? "http://localhost:3030";
    const res = await fetch(`${apiUrl}/api/v1/`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    return json.data;
  } catch {
    return { location: [], services: [], users: [] };
  }
}

export default async function HomePage() {
  const { location, services, users } = await getHomeData();

  return (
    <>
      <div>
        <section className="relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <WelcomeSearch
              locations={location}
              usersCount={users.length}
              servicesCount={services.length}
            />
          </div>
        </section>

        <section className="py-20 bg-white/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <HowItWorks />
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <MainServices services={services} />
          </div>
        </section>

        <section className="py-20 bg-white/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <WhyChooseUs />
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <PopularLocations locations={location} />
          </div>
        </section>

        <section className="py-20 bg-white/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SearchByName />
          </div>
        </section>

        <section className="py-8 pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <JoinUs />
          </div>
        </section>
      </div>
    </>
  );
}
