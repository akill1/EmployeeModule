import React, { useState } from 'react';
import styles from '../Qualification&DocumentsUpload/css/UploadDocumentsForm.module.css';
import DocumentCard from './DocumentCard'; // Import the reusable card
import { ReactComponent as BorderIcon } from '../../../../assets/Qualification/border.svg';

// --- Data for the documents ---
const initialDocuments = {
  uploadDocs: [
    { id: 'personalDetail', title: 'Personal Detail Form', file: null },
    { id: 'hiringApproval', title: 'Hiring Approval Form', file: null },
    { id: 'backgroundVerification', title: 'Background Verification Form', file: null },
    { id: 'esiDeclaration', title: 'ESI Declaration Form', file: null },
    { id: 'pfForm', title: 'PF Form', file: null },
    { id: 'resume', title: 'Resume', file: null },
    { id: 'previousPayslips', title: 'Previous Company Payslips', file: null },
    { id: 'gratuityForm', title: 'Gratuity Form', file: null },
    { id: 'others', title: 'Others', file: null },
  ],
  idProofs: [
    { id: 'passport', title: 'Passport', file: null },
    { id: 'panCard', title: 'Pan Card', file: null },
    { id: 'voterId', title: 'Voter Identity Card', file: null },
    { id: 'drivingLicense', title: 'Driving License', file: null },
    { id: 'aadhaarCard', title: 'Aadhaar Card', file: null },
  ],
};

const UploadDocumentsForm = () => {
  const [documents, setDocuments] = useState(initialDocuments);

  const handleFileChange = (docId, file) => {
    // This function finds the correct document by its ID and updates its file
    setDocuments(prevDocs => {
      const updatedDocs = { ...prevDocs };
      for (const key in updatedDocs) {
        updatedDocs[key] = updatedDocs[key].map(doc =>
          doc.id === docId ? { ...doc, file } : doc
        );
      }
      return updatedDocs;
    });
  };

  return (
    <div className={styles.formContainer}>
      <section className={styles.section}>

          <h2 className={styles.sectionTitle}>Upload Documents <BorderIcon /></h2>
        <div className={styles.grid}>
          {documents.uploadDocs.map(doc => (
            <DocumentCard key={doc.id} doc={doc} onFileChange={handleFileChange} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>ID Proofs <BorderIcon /></h2>
        <div className={styles.grid}>
          {documents.idProofs.map(doc => (
            <DocumentCard key={doc.id} doc={doc} onFileChange={handleFileChange} />
          ))}
        </div>
      </section>

      {/* You would have navigation buttons here, similar to the previous form */}
    </div>
  );
};

export default UploadDocumentsForm;