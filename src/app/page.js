import HeroSection from "@/components/birthday/HeroSection";
import MessageCard from "@/components/birthday/MessageCard";
import AgeTransition from "@/components/birthday/AgeTransition";
import PhotoGallery from "@/components/birthday/PhotoGallery";
import FinalWish from "@/components/birthday/FinalWish";

export default function Home() {
  return (
    <main className="min-h-dvh w-full bg-[#07040f] text-white">
      <HeroSection />
      <MessageCard />
      <AgeTransition />
      <PhotoGallery />
      <FinalWish />
    </main>
  );
}
