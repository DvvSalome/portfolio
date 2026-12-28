import { ContactCTA } from "@/components/ContactCTA";
import { OpenSource, Recognition, Services } from "@/components/home/HomeBlocks";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Masthead } from "@/components/Masthead";
import { PageChrome } from "@/components/PageChrome";
import { Experience, Process, Proof, Talks } from "@/components/v2/HomeV2";

export default function Home() {
  return (
    <main id="contenido">
      <div className="pagewrap pagewrap--hero2" id="inicio">
        <Masthead />
      </div>
      <div className="home" id="explora">
        <Proof />
        <SelectedWork />
        <Experience />
        <Process />
        <Talks />
        <Services />
        <OpenSource />
        <Recognition />
        <div className="subpage__cta">
          <ContactCTA />
        </div>
      </div>
      <PageChrome />
    </main>
  );
}
