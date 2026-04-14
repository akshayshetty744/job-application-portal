import { Provider } from "react-redux";
import { store } from "@/store/store";
import { useAppSelector } from "@/store/hooks";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import StepIndicator from "@/components/StepIndicator";
import PersonalInfoForm from "@/steps/PersonalInfoForm";
import EducationForm from "@/steps/EducationForm";
import WorkExperienceForm from "@/steps/WorkExperienceForm";
import SkillsForm from "@/steps/SkillsForm";
import AdditionalInfoForm from "@/steps/AdditionalInfoForm";
import ReviewForm from "@/steps/ReviewForm";
import StepGuard from "@/components/StepGuard"

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function FormApp() {
  const submitted = useAppSelector((s) => s.form.submitted);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, #e8edf8 0%, #f5f7ff 40%, #ffffff 100%)" }}>
      {!submitted && <StepIndicator />}
      <div className="flex-1 flex items-start justify-center px-4 pt-12 pb-16">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg border border-gray-100">
          <Routes>
  <Route path="/step-1" element={<PersonalInfoForm />} />

  <Route
    path="/step-2"
    element={
      <StepGuard step={2}>
        <EducationForm />
      </StepGuard>
    }
  />

  <Route
    path="/step-3"
    element={
      <StepGuard step={3}>
        <WorkExperienceForm />
      </StepGuard>
    }
  />

  <Route
    path="/step-4"
    element={
      <StepGuard step={4}>
        <SkillsForm />
      </StepGuard>
    }
  />

  <Route
    path="/step-5"
    element={
      <StepGuard step={5}>
        <AdditionalInfoForm />
      </StepGuard>
    }
  />

  <Route
    path="/step-6"
    element={
      <StepGuard step={6}>
        <ReviewForm />
      </StepGuard>
    }
  />

  <Route path="*" element={<Navigate to="/step-1" replace />} />
</Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter basename={BASE}>
        <FormApp />
      </BrowserRouter>
    </Provider>
  );
}
