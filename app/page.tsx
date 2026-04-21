import Hero from "@/component/Hero";
import Navbar from "@/component/Navbar";

export default function Home() {
  return (
<div className="relative h-fit lg:h-screen">
  <Navbar />
  <Hero />
  <div className=" absolute top-[92px] left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-[1px] bg-[#2A3C3A]" />
<div className="my-20 lg:my-0 relative lg:absolute lg:top-[857px] lg:left-1/2 lg:-translate-x-1/2 w-full max-w-[1440px] h-[1px] bg-[#2A3C3A]" />
</div>
  );
}
