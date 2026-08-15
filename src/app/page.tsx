import Hero from "@/components/Hero";
import ImpactNumbers from "@/components/ImpactNumbers";
import {ProfessionalStory} from "@/components/ProfessionalStory";
import {Expertise} from "@/components/Expertise";
import SelectedImpact from "@/components/SelectedImpact";
import LeadershipCallout from "@/components/LeadershipCallout";
import CredentialsStrip from "@/components/CredentialsStrip";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <ImpactNumbers />
      <ProfessionalStory />
      <Expertise />
      <SelectedImpact />
      <LeadershipCallout />
      <CredentialsStrip />
      <FinalCta />
    </main>
  );
}