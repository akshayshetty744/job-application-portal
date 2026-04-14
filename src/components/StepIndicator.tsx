import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

const steps = [
  { number: 1, path: "/step-1", title: "Personal Info" },
  { number: 2, path: "/step-2", title: "Education" },
  { number: 3, path: "/step-3", title: "Experience" },
  { number: 4, path: "/step-4", title: "Skills" },
  { number: 5, path: "/step-5", title: "Additional" },
  { number: 6, path: "/step-6", title: "Review" },
];

export default function StepIndicator() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const currentStepNumber = steps.find((s) => s.path === pathname)?.number ?? 1;

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-6 py-4">
        <div className="flex items-start justify-between relative">
          <div
            className="absolute top-4 left-0 right-0 h-px bg-gray-200 z-0"
            style={{ margin: "0 2rem" }}
          />
          {steps.map((step) => {
            const isCompleted = step.number < currentStepNumber;
            const isCurrent = step.number === currentStepNumber;
            const isClickable = step.number <= currentStepNumber;

            return (
              <div
                key={step.number}
                className={`flex flex-col items-center relative z-10 ${isClickable ? "cursor-pointer" : "cursor-default"}`}
                onClick={() => isClickable && navigate(step.path)}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200 border
                    ${isCompleted || isCurrent ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-300 text-gray-400"}
                  `}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.number}
                </div>
                <span
                  className={`mt-1.5 text-xs font-medium
                    ${isCurrent ? "text-blue-600" : isCompleted ? "text-gray-500" : "text-gray-400"}
                  `}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
