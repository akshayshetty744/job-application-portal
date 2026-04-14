import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface EducationRow {
  board: string;
  cgpa: string;
  passingYear: string;
}

export interface Education {
  ssc: EducationRow;
  hsc: EducationRow;
  graduation: EducationRow;
  postGraduation: EducationRow;
}

export interface WorkExperienceRow {
  companyName: string;
  jobTitle: string;
  duration: string;
}

export interface SkillsQualifications {
  technicalSkills: string;
  certifications: string;
}

export interface AdditionalInfo {
  coverLetter: string;
  resumeFileName: string;
}

export interface FormState {
  personalInfo: PersonalInfo;
  education: Education;
  workExperience: WorkExperienceRow[];
  skills: SkillsQualifications;
  additionalInfo: AdditionalInfo;
  submitted: boolean;
  currentStep: number; // ✅ ADD THIS
}

const initialState: FormState = {
  personalInfo: { name: "", email: "", phone: "", address: "" },
  education: {
    ssc: { board: "", cgpa: "", passingYear: "" },
    hsc: { board: "", cgpa: "", passingYear: "" },
    graduation: { board: "", cgpa: "", passingYear: "" },
    postGraduation: { board: "", cgpa: "", passingYear: "" },
  },
  workExperience: [{ companyName: "", jobTitle: "", duration: "" }],
  skills: { technicalSkills: "", certifications: "" },
  additionalInfo: { coverLetter: "", resumeFileName: "" },
  submitted: false,
  currentStep: 1,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    savePersonalInfo(state, action: PayloadAction<PersonalInfo>) {
      state.personalInfo = action.payload;
    },
    saveEducation(state, action: PayloadAction<Education>) {
      state.education = action.payload;
    },
    saveWorkExperience(state, action: PayloadAction<WorkExperienceRow[]>) {
      state.workExperience = action.payload;
    },
    saveSkills(state, action: PayloadAction<SkillsQualifications>) {
      state.skills = action.payload;
    },
    saveAdditionalInfo(state, action: PayloadAction<AdditionalInfo>) {
      state.additionalInfo = action.payload;
    },
    nextStep(state) {
    state.currentStep += 1;
    },
    prevStep(state) {
      state.currentStep -= 1;
    },
    goToStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
    submitForm(state) {
      state.submitted = true;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const {
  savePersonalInfo,
  saveEducation,
  saveWorkExperience,
  saveSkills,
  saveAdditionalInfo,
  nextStep,
  prevStep,
  goToStep,
  submitForm,
  resetForm,
} = formSlice.actions;

export default formSlice.reducer;
