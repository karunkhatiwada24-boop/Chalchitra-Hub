import Hero from "../components/landing/Hero";
import FeaturedMovies from "../components/landing/FeaturedMovies";
import MoodDiscovery from "../components/landing/MoodDiscovery";
import PopularMovies from "../components/landing/PopularMovies";
import AudienceReviews from "../components/landing/AudienceReviews";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedMovies />
      <MoodDiscovery />
      <PopularMovies />
      <AudienceReviews />
      <CallToAction />
    </>
  );
}
