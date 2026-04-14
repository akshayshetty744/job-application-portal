import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { nextStep, saveSkills } from "@/store/formSlice";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, Code } from "lucide-react";

const schema = z.object({
  technicalSkills: z.string().min(10, "Please list at least a few technical skills"),
  certifications: z.string(),
});

type FormData = z.infer<typeof schema>;

export default function SkillsForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saved = useAppSelector((s) => s.form.skills);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  const onSubmit = (data: FormData) => {
    dispatch(saveSkills(data));
    navigate("/step-5");
     dispatch(nextStep())
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-900">
          <Code className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Skills & Qualifications</h2>
        </div>
        <p className="text-gray-500 mt-1 text-sm">Tell us about your technical expertise</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Technical Skills <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-400 mb-1.5">List your programming languages, frameworks, and tools</p>
          <Textarea
            placeholder="e.g. JavaScript, TypeScript, React, Node.js, Python, SQL, Git..."
            rows={5}
            {...register("technicalSkills")}
            className={`border-gray-200 resize-none ${errors.technicalSkills ? "border-red-400" : ""}`}
          />
          {errors.technicalSkills && <p className="text-xs text-red-500 mt-1">{errors.technicalSkills.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Certifications <span className="text-gray-400 font-normal text-xs">(optional)</span>
          </label>
          <p className="text-xs text-gray-400 mb-1.5">List any professional certifications you hold</p>
          <Textarea
            placeholder="e.g. AWS Certified Solutions Architect, Google Cloud Professional, PMP..."
            rows={4}
            {...register("certifications")}
            className="border-gray-200 resize-none"
          />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={() => navigate("/step-3")}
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
