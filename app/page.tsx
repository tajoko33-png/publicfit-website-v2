import DesignPod from "@/components/DesignPod";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import GrantSupport from "@/components/GrantSupport";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import QuoteForm from "@/components/QuoteForm";
import TurnkeySolutions from "@/components/TurnkeySolutions";
import WhatWeDo from "@/components/WhatWeDo";
import WhyPublicFit from "@/components/WhyPublicFit";
import ScrollProgress from "@/components/ScrollProgress";
import ProjectShowcase from "@/components/ProjectShowcase";
import Stats from "@/components/Stats";
import FeatureBanner from "@/components/FeatureBanner";


export default function Home() {
  return (
    <main>
      <Navbar />
      <ScrollProgress />
      <Hero />
      <WhatWeDo />
      <TurnkeySolutions />
      <Packages />
      <ProjectShowcase />
      <Stats />
      <FeatureBanner />
      <DesignPod />
      <GrantSupport />
      <WhyPublicFit />
      <Process />
      <FAQ />
      <QuoteForm />
      <Footer />
    </main>
  );
}
