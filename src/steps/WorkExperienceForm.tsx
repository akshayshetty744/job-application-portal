import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { nextStep, saveWorkExperience } from "@/store/formSlice";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, Briefcase, Plus, Trash2 } from "lucide-react";

const rowSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  duration: z.string().min(1, "Duration is required"),
});

const schema = z.object({
  workExperience: z.array(rowSchema).min(1, "Add at least one entry"),
});

type FormData = z.infer<typeof schema>;

export default function WorkExperienceForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saved = useAppSelector((s) => s.form.workExperience);

  const { register, control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      workExperience: saved.length > 0 ? saved : [{ companyName: "", jobTitle: "", duration: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "workExperience" });

  const onSubmit = (data: FormData) => {
    dispatch(saveWorkExperience(data.workExperience));
    navigate("/step-4");
     dispatch(nextStep())
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-900">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Work Experience</h2>
        </div>
        <p className="text-gray-500 mt-1 text-sm">Add your professional experience</p>
      </div>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
              <span className="text-sm font-semibold text-gray-700">Experience {index + 1}</span>
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="ABC Corporation"
                  {...register(`workExperience.${index}.companyName`)}
                  className={`h-10 border-gray-200 ${errors.workExperience?.[index]?.companyName ? "border-red-400" : ""}`}
                />
                {errors.workExperience?.[index]?.companyName && (
                  <p className="text-xs text-red-500 mt-1">{errors.workExperience[index]?.companyName?.message}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Job Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="Software Engineer"
                    {...register(`workExperience.${index}.jobTitle`)}
                    className={`h-10 border-gray-200 ${errors.workExperience?.[index]?.jobTitle ? "border-red-400" : ""}`}
                  />
                  {errors.workExperience?.[index]?.jobTitle && (
                    <p className="text-xs text-red-500 mt-1">{errors.workExperience[index]?.jobTitle?.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Duration <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="2 years"
                    {...register(`workExperience.${index}.duration`)}
                    className={`h-10 border-gray-200 ${errors.workExperience?.[index]?.duration ? "border-red-400" : ""}`}
                  />
                  {errors.workExperience?.[index]?.duration && (
                    <p className="text-xs text-red-500 mt-1">{errors.workExperience[index]?.duration?.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ companyName: "", jobTitle: "", duration: "" })}
          className="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Another Experience
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={() => navigate("/step-2")}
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
