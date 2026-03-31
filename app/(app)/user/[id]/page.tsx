import { notFound, redirect } from "next/navigation";
import { ProfileContainer } from "@/components/profile/profile-container";
import { CreateProfilePage } from "@/components/profile/create-profile-page";
import { createClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getProfile(id: string) {
  try {
    const apiUrl = process.env.API_URL ?? "http://localhost:3030";
    const res = await fetch(`${apiUrl}/api/v1/providers/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // UUID → this is a Supabase user ID
  if (UUID_REGEX.test(id)) {
    const supabase = await createClient();
    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser();

    // Only the owner can land on their own UUID route
    if (!supabaseUser || supabaseUser.id !== id) notFound();

    // If they already have a backend profile, redirect straight to it
    const backendId = supabaseUser.user_metadata?.backend_id;
    if (backendId) redirect(`/user/${backendId}`);

    // No backend profile yet → show the create-profile form
    return <CreateProfilePage userEmail={supabaseUser.email ?? ""} />;
  }

  const data = await getProfile(id);

  if (!data || !data.user) notFound();

  const { user, works, reviews, totalReviews, count } = data;

  return (
    <ProfileContainer
      user={user}
      initialWorks={works ?? []}
      initialReviews={reviews ?? []}
      initialTotalReviews={totalReviews ?? 0}
      initialWorkCount={count ?? 0}
    />
  );
}
