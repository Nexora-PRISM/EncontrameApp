import { SofiaWelcomeHeroSection } from '@/features/sofia-welcome/sections/sofia-welcome-hero-section';
import { useSofiaWelcomeController } from '@/features/sofia-welcome/sofia-welcome.controller';
import { SofiaThemeScope } from '@/lib/brand-theme';

/** Tela da Sofia: as cores e o claro/escuro escolhidos para ela valem só aqui dentro. */
export default function SofiaWelcomePage() {
  return (
    <SofiaThemeScope>
      <SofiaWelcomePageContent />
    </SofiaThemeScope>
  );
}

function SofiaWelcomePageContent() {
  const controller = useSofiaWelcomeController();

  return <SofiaWelcomeHeroSection controller={controller} />;
}
