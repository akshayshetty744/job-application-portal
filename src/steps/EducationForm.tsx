import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { nextStep, saveEducation } from "@/store/formSlice";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";

const eduRowSchema = z.object({
  enabled: z.boolean(),
  board: z.string(),
  cgpa: z.string(),
  passingYear: z.string(),
});

const schema = z
  .object({
    ssc: eduRowSchema,
    hsc: eduRowSchema,
    graduation: eduRowSchema,
    postGraduation: eduRowSchema,
  })
  .superRefine((data, ctx) => {
    const check = (
      key: "ssc" | "hsc" | "graduation" | "postGraduation",
      label: string
    ) => {
      const row = data[key];
      if (!row.enabled) return;
      if (!row.board || row.board.length < 2)
        ctx.addIssue({ code: "custom", path: [key, "board"], message: `${label} board/university is required` });
      if (!row.cgpa)
        ctx.addIssue({ code: "custom", path: [key, "cgpa"], message: "CGPA is required" });
      else {
        const n = parseFloat(row.cgpa);
        if (isNaN(n) || n < 0 || n > 10)
          ctx.addIssue({ code: "custom", path: [key, "cgpa"], message: "CGPA must be 0–10" });
      }
      const currentYear = new Date().getFullYear();

      if (!row.passingYear || !/^\d{4}$/.test(row.passingYear)) {
        ctx.addIssue({ code: "custom", path: [key, "passingYear"], message: "Enter a valid 4-digit year" });
      } else {
        const year = Number(row.passingYear);
        if (year > currentYear) {
          ctx.addIssue({ code: "custom", path: [key, "passingYear"], message: `Passing year cannot be after ${currentYear}` });
        }
      }
    };
    check("ssc", "SSC");
    check("hsc", "HSC");
    check("graduation", "Graduation");
    check("postGraduation", "Post Graduation");
  });

type FormData = z.infer<typeof schema>;

const levels = [
  { key: "ssc" as const, label: "10th / SSC (Secondary School Certificate)" },
  { key: "hsc" as const, label: "12th / HSC (Higher Secondary Certificate)" },
  { key: "graduation" as const, label: "Graduation / Bachelor's Degree" },
  { key: "postGraduation" as const, label: "Post Graduation / Master's Degree" },
];

export default function EducationForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saved = useAppSelector((s) => s.form.education);

  const defaultValues: FormData = {
    ssc: { enabled: !!saved.ssc.board, ...saved.ssc },
    hsc: { enabled: !!saved.hsc.board, ...saved.hsc },
    graduation: { enabled: !!saved.graduation.board, ...saved.graduation },
    postGraduation: { enabled: !!saved.postGraduation.board, ...saved.postGraduation },
  };

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const watchAll = watch();
  const [expanded, setExpanded] = useState({
    ssc: defaultValues.ssc.enabled,
    hsc: defaultValues.hsc.enabled,
    graduation: defaultValues.graduation.enabled,
    postGraduation: defaultValues.postGraduation.enabled,
  });

  const toggleLevel = (key: keyof typeof expanded) => {
    const newVal = !watchAll[key].enabled;
    setValue(`${key}.enabled` as any, newVal);
    setExpanded((prev) => ({ ...prev, [key]: newVal }));
  };

  const onSubmit = (data: FormData) => {
    dispatch(
      saveEducation({
        ssc: { board: data.ssc.board, cgpa: data.ssc.cgpa, passingYear: data.ssc.passingYear },
        hsc: { board: data.hsc.board, cgpa: data.hsc.cgpa, passingYear: data.hsc.passingYear },
        graduation: { board: data.graduation.board, cgpa: data.graduation.cgpa, passingYear: data.graduation.passingYear },
        postGraduation: { board: data.postGraduation.board, cgpa: data.postGraduation.cgpa, passingYear: data.postGraduation.passingYear },
      })
    );
     dispatch(nextStep())
    navigate("/step-3");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-900">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Educational Background</h2>
        </div>
        <p className="text-gray-500 mt-1 text-sm">Select and fill your educational qualifications</p>
      </div>

      <div className="space-y-3">
        {levels.map((level) => {
          const isOpen = expanded[level.key];
          const errs = errors[level.key] as any;
          return (
            <div key={level.key} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleLevel(level.key)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"
                  }`}
                >
                  {isOpen && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-800 flex-1">{level.label}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 bg-gray-50 border-t border-gray-100">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Board / University <span className="text-red-500">*</span>
                      </label>
                      <Input
                        placeholder="Enter Board or University name"
                        {...register(`${level.key}.board`)}
                        className={`h-9 text-sm border-gray-200 bg-white ${errs?.board ? "border-red-400" : ""}`}
                      />
                      {errs?.board && <p className="text-xs text-red-500 mt-1">{errs.board.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        CGPA / % <span className="text-red-500">*</span>
                      </label>
                      <Input
                        placeholder="e.g. 8.5"
                        {...register(`${level.key}.cgpa`)}
                        className={`h-9 text-sm border-gray-200 bg-white ${errs?.cgpa ? "border-red-400" : ""}`}
                      />
                      {errs?.cgpa && <p className="text-xs text-red-500 mt-1">{errs.cgpa.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Passing Year <span className="text-red-500">*</span>
                      </label>
                      <Input
                        placeholder="e.g. 2020"
                        maxLength={4}
                        {...register(`${level.key}.passingYear`)}
                        className={`h-9 text-sm border-gray-200 bg-white ${errs?.passingYear ? "border-red-400" : ""}`}
                      />
                      {errs?.passingYear && <p className="text-xs text-red-500 mt-1">{errs.passingYear.message}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={() => navigate("/step-1")}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
