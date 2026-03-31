"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { createClient } from "@/lib/supabase/client";
import { UserInfoCard, type UserProfile, type ReviewItem } from "./user-info-card";
import { WorksList } from "./works-list";
import { WorkModal } from "./work-modal";
import { HerfaButton } from "@/components/ui/herfa-button";
import { StarRating } from "@/components/ui/star-rating";

type WorkItem = {
  id: number;
  title: string;
  content: string;
  image: string;
  userId: number;
};

interface ProfileContainerProps {
  user: UserProfile;
  initialWorks: WorkItem[];
  initialReviews: ReviewItem[];
  initialTotalReviews: number;
  initialWorkCount: number;
}

export function ProfileContainer({
  user,
  initialWorks,
  initialReviews,
  initialTotalReviews,
  initialWorkCount,
}: ProfileContainerProps) {
  const { t } = useTranslation();

  const [image, setImage] = useState(user.image || "/images/profile.svg");
  const [works, setWorks] = useState<WorkItem[]>(initialWorks);
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [totalReviews, setTotalReviews] = useState(initialTotalReviews);
  const [resultCount, setResultCount] = useState(initialWorkCount);
  const [page, setPage] = useState(1);
  const [workLoading, setWorkLoading] = useState(false);
  const [workError, setWorkError] = useState("");
  const [addWorkVisible, setAddWorkVisible] = useState(false);

  // Phase 1: isAuth based on matching Supabase email to provider email.
  // TODO Phase 2: match by provider ID stored in Supabase user metadata.
  const [isAuth, setIsAuth] = useState(false);
  const [canReview, setCanReview] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      const supabaseUser = data.user;
      if (!supabaseUser) return;
      setCanReview(true);
      if (supabaseUser.email === user.email) setIsAuth(true);
    });
  }, [user.email]);

  // Fetch works when page changes (after initial load)
  useEffect(() => {
    if (page === 1) return; // page 1 came from server
    setWorkLoading(true);
    fetch(`/api/v1/work/${user.id}?page=${page}`)
      .then(async (r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => {
        setWorks(data.data ?? []);
        setWorkLoading(false);
      })
      .catch(() => {
        setWorkError(t("error"));
        setWorkLoading(false);
      });
  }, [page]);

  const addWork = async (values: any) => {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("content", values.content);
    if (values.image?.[0] instanceof File) {
      formData.append("image", values.image[0]);
    }
    const res = await fetch("/api/v1/work", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error();
    return res.json();
  };

  const handleAddWorkSuccess = (work: WorkItem) => {
    setWorks((prev) => [work, ...prev]);
  };

  const handleReviewAdded = (review: ReviewItem) => {
    setReviews((prev) => [review, ...prev]);
  };

  const updateWork = (_id: number, updated: any) => {
    setWorks((prev) => prev.map((w) => (w.id === _id ? updated : w)));
  };

  const deleteWork = (_id: number) => {
    setWorks((prev) => prev.filter((w) => w.id !== _id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
      <UserInfoCard
        user={user}
        image={image}
        setImage={setImage}
        totalReviews={totalReviews}
        isAuth={isAuth}
        onReviewAdded={handleReviewAdded}
        canReview={canReview}
      />

      {isAuth && (
        <div className="flex justify-end">
          <HerfaButton
            variant="primary"
            icon={<Plus size={16} />}
            onClick={() => setAddWorkVisible(true)}
          >
            {t("add-button")}
          </HerfaButton>
        </div>
      )}

      <WorkModal
        visible={addWorkVisible}
        handelVisible={setAddWorkVisible}
        modalText={t("add-button")}
        handelFinisher={addWork}
        addSuccessWork={handleAddWorkSuccess}
      />

      <WorksList
        works={works}
        page={page}
        onPageChange={setPage}
        resultCount={resultCount}
        isAuth={isAuth}
        isLoading={workLoading}
        error={workError}
        updateWork={updateWork}
        deleteWork={deleteWork}
      />

      {reviews.length > 0 && (
        <div>
          <h2 className="headline-text">{t("review")}</h2>
          <div className="flex flex-col gap-4 mt-4">
            {reviews.map((review, i) => (
              <div
                key={`${review.userId}-${i}`}
                className="glass-card p-5 flex flex-col items-center gap-3 text-center"
              >
                <StarRating value={review.rate} disabled allowHalf size="md" />
                <p className="text-gray-600 text-sm italic leading-relaxed">
                  &ldquo;{review.content}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                    {String(review.userId).slice(0, 1).toUpperCase()}
                  </div>
                  <span className="text-xs text-gray-500">
                    {`Client #${review.userId}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
