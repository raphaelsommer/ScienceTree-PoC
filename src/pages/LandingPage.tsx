import { ArchitectureStack } from '@/components/landing/ArchitectureStack'
import { ExploreLinks, LandingFooter } from '@/components/landing/ExploreLinks'
import { Hero } from '@/components/landing/Hero'
import { Problems } from '@/components/landing/Problems'
import { Requirements } from '@/components/landing/Requirements'
import { TokenMembrane } from '@/components/landing/TokenMembrane'
import { WhyDecentralise } from '@/components/landing/WhyDecentralise'

export default function LandingPage() {
  return (
    <div className="space-y-20 pb-8">
      <Hero />
      <Problems />
      <Requirements />
      <ArchitectureStack />
      <TokenMembrane />
      <WhyDecentralise />
      <ExploreLinks />
      <LandingFooter />
    </div>
  )
}
