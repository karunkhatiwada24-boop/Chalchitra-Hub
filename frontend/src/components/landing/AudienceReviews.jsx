import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Card from "../ui/Card";
import MoodImage from "../ui/MoodImage";
import { AUDIENCE_REVIEWS } from "../../data/landingData";

export default function AudienceReviews() {
  return (
    <section id="reviews" className="scroll-mt-24 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.7px] text-white">
              From the audience
            </h2>
            <p className="mt-1 text-sm text-muted">
              Real people. Real feelings. Honest reviews.
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-white"
          >
            All reviews
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {AUDIENCE_REVIEWS.map((review) => (
            <Card key={review.id} className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#394340] text-xs font-semibold text-[#D2DCD5]">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-white">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-subtle">{review.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={12}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-xs text-subtle">
                  On <span className="font-semibold text-white">{review.movie}</span>
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-chip px-3 py-1 text-[11px] font-medium text-white/85">
                  <MoodImage mood={review.moodId} size={14} />
                  {review.moodLabel}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
