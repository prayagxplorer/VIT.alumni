import { AlumniProfileForm } from "@/features/profiles";
import { OnboardingLayout } from "@/components/layouts/OnboardingLayout";

export default function AlumniSetupPage() {
  return (
    <OnboardingLayout
      step={1}
      totalSteps={1}
      title="Set up your alumni profile"
      description="Students see your name, role and expertise next to every answer you give."
    >
      <AlumniProfileForm />
    </OnboardingLayout>
  );
}
