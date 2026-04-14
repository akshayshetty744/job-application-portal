import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { submitForm, resetForm } from "@/store/formSlice";
import { ArrowLeft, CheckCircle2, ClipboardCheck, RefreshCw } from "lucide-react";

function SectionCard({
  title,
  stepPath,
  children,
}: {
  title: string;
  stepPath: string;
  children: React.ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="font-semibold text-gray-800 text-sm">{title}</span>
        <button
          type="button"
          onClick={() => navigate(stepPath)}
          className="text-xs text-blue-600 hover:underline"
        >
          Edit
        </button>
      </div>
      <div className="px-4 pb-4 border-t border-gray-100">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 mt-2">
      <span className="text-xs text-gray-400 w-28 flex-shrink-0">{label}:</span>
      <span className="text-xs text-gray-700 break-all">{value || "—"}</span>
    </div>
  );
}

export default function ReviewForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { personalInfo, education, workExperience, skills, additionalInfo, submitted } = useAppSelector((s) => s.form);

  useEffect(() => {
    if (!submitted) return;

    window.history.pushState(null, "", window.location.pathname);

    const onPopState = () => {
      navigate("/step-6", { replace: true });
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [submitted, navigate]);

  if (submitted) {
    return (
      <div className="p-12 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-500 animate-checkmark" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
        <p className="text-gray-500 text-sm max-w-sm">
          Thank you, <span className="font-semibold text-gray-800">{personalInfo.name}</span>! Your application has been successfully submitted. We will be in touch soon.
        </p>
        <button
          onClick={() => {
            dispatch(resetForm());
            navigate("/step-1");
          }}
          className="mt-8 flex items-center gap-2 border border-gray-300 text-gray-600 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Start New Application
        </button>
      </div>
    );
  }

  const eduLevels = [
    { label: "SSC", data: education.ssc },
    { label: "HSC", data: education.hsc },
    { label: "Graduation", data: education.graduation },
    { label: "Post Graduation", data: education.postGraduation },
  ].filter((e) => e.data.board);

  return (
    <div className="p-8">
      <div className="flex items-start gap-3 mb-6">
        <ClipboardCheck className="w-7 h-7 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Review Your Application</h2>
          <p className="text-gray-500 mt-0.5 text-sm">Please review all information before submitting</p>
        </div>
      </div>

      <div className="space-y-3">
        <SectionCard title="Personal Information" stepPath="/step-1">
          <Row label="Name" value={personalInfo.name} />
          <Row label="Email" value={personalInfo.email} />
          <Row label="Phone" value={personalInfo.phone} />
          <Row label="Address" value={personalInfo.address} />
        </SectionCard>

        <SectionCard title="Education" stepPath="/step-2">
          {eduLevels.length === 0 ? (
            <p className="text-xs text-gray-400 mt-2 italic">No education details added.</p>
          ) : (
            eduLevels.map(({ label, data }) => (
              <div key={label} className="mt-2">
                <p className="text-xs font-semibold text-gray-600">{label}</p>
                <Row label="Board/Univ." value={data.board} />
                <Row label="CGPA" value={data.cgpa} />
                <Row label="Year" value={data.passingYear} />
              </div>
            ))
          )}
        </SectionCard>

        <SectionCard title="Work Experience" stepPath="/step-3">
          {workExperience.filter((w) => w.companyName).length === 0 ? (
            <p className="text-xs text-gray-400 mt-2 italic">No work experience added.</p>
          ) : (
            workExperience
              .filter((w) => w.companyName)
              .map((exp, i) => (
                <div key={i} className="mt-2">
                  <p className="text-xs font-semibold text-gray-600">Experience {i + 1}</p>
                  <Row label="Company" value={exp.companyName} />
                  <Row label="Job Title" value={exp.jobTitle} />
                  <Row label="Duration" value={exp.duration} />
                </div>
              ))
          )}
        </SectionCard>

        <SectionCard title="Skills & Qualifications" stepPath="/step-4">
          <Row label="Technical Skills" value={skills.technicalSkills} />
          {skills.certifications && <Row label="Certifications" value={skills.certifications} />}
        </SectionCard>

        <SectionCard title="Additional Information" stepPath="/step-5">
          <Row
            label="Cover Letter"
            value={
              additionalInfo.coverLetter
                ? additionalInfo.coverLetter.slice(0, 80) + (additionalInfo.coverLetter.length > 80 ? "..." : "")
                : ""
            }
          />
          <Row label="Resume" value={additionalInfo.resumeFileName ? "Resume uploaded" : "Not uploaded"} />
        </SectionCard>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <button
          type="button"
          onClick={() => navigate("/step-5")}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          type="button"
          onClick={() => dispatch(submitForm())}
          className="flex-1 bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg text-sm font-semibold transition-colors"
        >
          Submit Application
        </button>
      </div>
    </div>
  );
}
