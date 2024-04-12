"use client";
import Cards from "@/features/zoomParallax/Cards";
import ZoomParallax from "@/features/zoomParallax/ZoomParallax";

export default function Home() {
  return (
    <main className="mt-[50vh] mb-[100vh]">
      <ZoomParallax />
      <div className=" container mx-auto py-10">
        <Cards />
      </div>
    </main>
  );
}
