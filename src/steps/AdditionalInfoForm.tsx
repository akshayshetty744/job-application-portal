import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { nextStep, saveAdditionalInfo } from "@/store/formSlice";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, FileText, Upload, X } from "lucide-react";

const schema = z.object({
  coverLetter: z.string().min(50, "Cover letter should be at least 50 characters"),
  resumeFileName: z.string().min(1, "Please upload your resume"),
});

type FormData = z.infer<typeof schema>;

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export default function AdditionalInfoForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saved = useAppSelector((s) => s.form.additionalInfo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  const resumeFileName = watch("resumeFileName");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      alert("Only PDF or Word documents are accepted.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("File must be under 5MB.");
      return;
    }
    setValue("resumeFileName", file.name, { shouldValidate: true });
  };

  const onSubmit = (data: FormData) => {
    dispatch(saveAdditionalInfo(data));
    navigate("/step-6");
     dispatch(nextStep())
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-900">
          <FileText className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Additional Information</h2>
        </div>
        <p className="text-gray-500 mt-1 text-sm">Upload your resume and cover letter</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cover Letter <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-400 mb-1.5">Write a brief cover letter explaining why you're a good fit</p>
          <Textarea
            placeholder={"Dear Hiring Manager,\n\nI am writing to express my interest in..."}
            rows={7}
            {...register("coverLetter")}
            className={`border-gray-200 resize-none ${errors.coverLetter ? "border-red-400" : ""}`}
          />
          {errors.coverLetter && <p className="text-xs text-red-500 mt-1">{errors.coverLetter.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Resume <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-400 mb-1.5">Upload your resume (PDF, DOC, DOCX)</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFileChange}
          />

          {!resumeFileName ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors
                ${errors.resumeFileName ? "border-red-300" : "border-gray-200 hover:border-gray-300"}`}
            >
              <Upload className="w-8 h-8 text-gray-400 mb-3" strokeWidth={1.5} />
              <p className="text-sm font-medium text-gray-700">Click to upload resume</p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC, or DOCX</p>
            </div>
          ) : (
            <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl bg-gray-50">
              <div className="flex-1 text-sm text-gray-700 font-medium truncate">{resumeFileName}</div>
              <button
                type="button"
                onClick={() => {
                  setValue("resumeFileName", "", { shouldValidate: true });
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {errors.resumeFileName && <p className="text-xs text-red-500 mt-1">{errors.resumeFileName.message}</p>}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={() => navigate("/step-4")}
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
