import { Navigate } from "react-router-dom"
import { useAppSelector } from "@/store/hooks"

interface Props {
  step: number
  children: React.ReactNode
}

export default function StepGuard({ step, children }: Props) {
  const currentStep = useAppSelector((s) => s.form.currentStep)
  const submitted = useAppSelector((s) => s.form.submitted)

  if (submitted && step < 5) {
    return <Navigate to="/step-6" replace />
  }

  if (step > currentStep) {
    return <Navigate to={`/step-${currentStep}`} replace />
  }

  return <>{children}</>
}