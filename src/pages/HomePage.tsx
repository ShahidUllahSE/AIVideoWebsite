import {
  AiServices,
  Benefits,
  EditingOptions,
  FinalCta,
  Hero,
  HowItWorks,
  Pipeline,
  Pricing,
  Tools,
  TrustStrip,
} from '@/features/landing'

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AiServices />
      <Tools />
      <HowItWorks />
      <EditingOptions />
      <Pipeline />
      <Benefits />
      <Pricing />
      <FinalCta />
    </>
  )
}
