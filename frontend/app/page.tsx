import HeroSection from "@/components/hero-section";
import { generateSEO } from "@/components/seo";
import { SEOSchema } from "@/components/seo-schema";

export const metadata = generateSEO({
  title: "Nexira",

  description:
    "Nexira is an AI medical voice agent that enables voice-based medical consultations, symptom analysis, clinical documentation automation, patient sentiment detection, and secure healthcare workflow support.",

  keywords: [
    "AI medical voice agent",
    "AI medical voice consultation",
    "healthcare voice assistant",
    "voice-based healthcare AI",
    "AI symptom checker",
    "symptom analysis AI",
    "clinical documentation automation",
    "AI medical transcription",
    "voice to EHR",
    "medical visit summary AI",
    "patient sentiment analysis",
    "medical urgency detection",
    "medical conversational AI",
    "voice AI for hospitals",
    "clinical voice assistant",
    "medical AI compliance"
  ],

  image: "/robot_profile.png",
  url: "http://localhost:3000",
});
export default function Home() {
  
  return (
    <>
     <SEOSchema
        title="Nexira"
        description="Nexira is an AI medical voice agent that enables voice-based medical consultations, symptom analysis, clinical documentation automation, patient sentiment detection, and secure healthcare workflow support."
        url="http://localhost:3000"
        image="/robot_profile.png"
      />
      <main>
        <HeroSection></HeroSection>
      </main>
    </>
  );
}
