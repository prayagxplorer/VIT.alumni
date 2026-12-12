import { StudentProfileForm } from "@/features/profiles";
import { OnboardingLayout } from "@/components/layouts/OnboardingLayout";

export default function StudentSetupPage() {
  return (
    <OnboardingLayout
      step={1}
      totalSteps={2}
      title="Tell us about yourself"
      description="This stays private — it's never shown on the board. Next, you'll choose the anonymous name others will see."
    >
      <StudentProfileForm />
    </OnboardingLayout>
  );
}
