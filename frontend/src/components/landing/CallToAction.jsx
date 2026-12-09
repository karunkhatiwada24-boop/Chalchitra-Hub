import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[2.2px] text-subtle uppercase">
              Less Scrolling. More Feeling.
            </p>
            <h2 className="mt-2 text-[24px] font-bold tracking-[-0.5px] text-white sm:text-[28px]">
              Your next favorite movie is a mood away.
            </h2>
          </div>

          <Button as={Link} to="/register" className="shrink-0">
            Find your next movie
            <ArrowRight size={15} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
