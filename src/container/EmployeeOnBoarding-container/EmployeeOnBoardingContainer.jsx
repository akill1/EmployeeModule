import React from "react";
import { Routes, Route, Navigate, useNavigate, useMatch } from "react-router-dom";
import EmployeeOnboardingHeader from "../../components/EmployeeComponents/EmployeeOnboardingHeader";
import EmployeeNavTabOnBoarding from "../../components/EmployeeComponents/EmployeeNavtab";
import { onboardingSteps } from "../../config/onboardingTabs";
import QualificationForm from "../../components/EmployeeComponents/BasicInfoForms/Qualification&DocumentsUpload/QualificationForm";
import UploadDocumentsForm from "../../components/EmployeeComponents/BasicInfoForms/Qualification&DocumentsUpload/UploadDocumentsForm";

import BasicInfo from "../../components/EmployeeComponents/BasicInfoForms/BasicInfo.forms";
import AddressInfoFormNew from "../../components/EmployeeComponents/BasicInfoForms/Address/AddressInfoForm";
const FamilyInfo = () => <div>Family Info</div>;
const PreviousEmployerInfo = () => <div>Previous Employer Info</div>;
const UploadDocuments = () => <div>Upload Documents</div>;
const CategoryInfo = () => <div>Category Info</div>;
const BankInfo = () => <div>Bank Info</div>;

const NewEmployeeOnboarding = () => {
  const navigate = useNavigate();

  // Match route for active tab
  const match = useMatch("/new-employee-onboarding/:tab");
  const currentTab = match?.params?.tab;

  const handleBack = () => navigate(-1);

  // ✅ Correct step calculation
  let step = 1;
  if (currentTab) {
    const currentStepIndex = onboardingSteps.findIndex((s) =>
      s.path.endsWith(currentTab)
    );
    step = currentStepIndex !== -1 ? currentStepIndex + 1 : 1;
  }

  const totalSteps = onboardingSteps.length;

  return (
    <div style={{ backgroundColor: '#ffffff', height:'100%' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#ffffff'}}>
        <EmployeeOnboardingHeader
          step={step}
          totalSteps={totalSteps}
          onBack={handleBack}
        />
      </div>

      {/* Nav Tabs */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: "#ffffff",
          padding: "10px 32px",
       
        }}
      >
        <EmployeeNavTabOnBoarding />
      </div>

      {/* Content */}
      <div
        style={{
          backgroundColor: "#ffffff",
          margin: "24px",
          padding: "24px",
          borderRadius: "8px",
          height: "calc(100vh - 200px)",
          overflow: "hidden",
        }}
      >
        <Routes>
          <Route index element={<Navigate to="basic-info" replace />} />
          <Route path="basic-info" element={<BasicInfo />} />
          <Route path="address-info" element={<AddressInfoFormNew />} />
          <Route path="family-info" element={<FamilyInfo />} />
          <Route path="previous-employer-info" element={<PreviousEmployerInfo />} />
          <Route path="qualification" element={<QualificationForm />} />
          <Route path="upload-documents" element={<UploadDocumentsForm />} />
          <Route path="category-info" element={<CategoryInfo />} />
          <Route path="bank-info" element={<BankInfo />} />
        </Routes>
      </div>
    </div>
  );
};

export default NewEmployeeOnboarding;
