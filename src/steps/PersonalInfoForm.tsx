import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { nextStep, savePersonalInfo } from "@/store/formSlice";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, User } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().regex(/^[+]?[\d\s\-().]{7,15}$/, "Please enter a valid phone number"),
  address: z.string().min(5, "Address must be at least 5 characters"),
});

type FormData = z.infer<typeof schema>;

export default function PersonalInfoForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saved = useAppSelector((s) => s.form.personalInfo);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  const onSubmit = (data: FormData) => {
    dispatch(savePersonalInfo(data));
    navigate("/step-2");
    dispatch(nextStep())
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-900">
          <User className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Personal Information</h2>
        </div>
        <p className="text-gray-500 mt-1 text-sm">Please provide your basic details</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="John Doe"
            {...register("name")}
            className={`h-11 border-gray-200 focus-visible:ring-blue-500 ${errors.name ? "border-red-400" : ""}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <Input
            type="email"
            placeholder="john.doe@example.com"
            {...register("email")}
            className={`h-11 border-gray-200 focus-visible:ring-blue-500 ${errors.email ? "border-red-400" : ""}`}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <Input
            type="tel"
            placeholder="+1234567890"
            {...register("phone")}
            className={`h-11 border-gray-200 focus-visible:ring-blue-500 ${errors.phone ? "border-red-400" : ""}`}
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Address <span className="text-red-500">*</span>
          </label>
          <Textarea
            placeholder="123 Main Street, City, State, ZIP"
            rows={3}
            {...register("address")}
            className={`border-gray-200 focus-visible:ring-blue-500 resize-none ${errors.address ? "border-red-400" : ""}`}
          />
          {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>}
        </div>
      </div>

      <div className="flex justify-end mt-8">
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
