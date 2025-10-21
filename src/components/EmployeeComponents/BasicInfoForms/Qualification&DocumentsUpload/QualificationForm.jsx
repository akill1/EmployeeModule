import React from 'react';
import { Formik, Form, Field, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from '../Qualification&DocumentsUpload/css/QualificationForm.module.css';

// 1. Import your custom widgets and the new adapter
import FormikDropdown from '../Qualification&DocumentsUpload/FormikDropdown'; // The adapter for your dropdown
import Inputbox from '../../../../widgets/Inputbox/InputBox';      // Your custom input box
import { ReactComponent as BorderIcon } from '../../../../assets/Qualification/border.svg';
import { ReactComponent as UploadIcon } from '../../../../assets/Qualification/Upload.svg';

// --- Icon placeholders ---
const AddIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
// --- Form Validation Schema ---
const validationSchema = Yup.object().shape({
    qualifications: Yup.array().of(
        Yup.object().shape({
            qualification: Yup.string().required('Qualification is required'),
            degree: Yup.string().required('Degree is required'),
            university: Yup.string().required('University is required'),
            institute: Yup.string().required('Institute is required'),
            year: Yup.number().typeError('Must be a valid year').required('Year is required'),
            certificate: Yup.mixed().required('A certificate file is required'),
        })
    ),
});

const initialQualification = {
    qualification: '', degree: '', specialization: '',
    university: '', institute: '', year: '', certificate: null,
};

// --- Data for the dropdowns ---
const qualificationOptions = ["B.Tech", "M.Tech", "B.Sc", "M.Sc"];
const degreeOptions = ["Computer Science", "Electronics", "Mechanical", "Civil"];

const QualificationForm = () => {
    return (
        <div className={styles.formContainer}>
            <Formik
                initialValues={{ qualifications: [initialQualification] }}
                validationSchema={validationSchema}
                onSubmit={(values) => {
                    console.log("Form Data:", values);
                    alert("Form submitted! Check the console for data.");
                }}
            >
                {({ values, setFieldValue }) => (
                    <Form>
                        <FieldArray name="qualifications">
                            {({ push }) => (
                                <>
                                    {values.qualifications.map((_, index) => (
                                        <div key={index} className={styles.qualificationBlock}>
                                            <h2 className={styles.formSectionTitle}>
                                                 Qualification Details <BorderIcon />
                                            </h2>
                                            <div className={styles.formGrid}>
                                                {/* 2. Use the adapter for your dropdowns */}
                                                <Field
                                                    name={`qualifications.${index}.qualification`}
                                                    component={FormikDropdown}
                                                    dropdownname="Qualification"
                                                    results={qualificationOptions}
                                                />
                                                <Field
                                                    name={`qualifications.${index}.degree`}
                                                    component={FormikDropdown}
                                                    dropdownname="Degree"
                                                    results={degreeOptions}
                                                />
                                                <Field
                                                    name={`qualifications.${index}.specialization`}
                                                    component={Inputbox}
                                                    label="Specialization"
                                                    placeholder="Enter Specialization"
                                                />
                                                <Field
                                                    name={`qualifications.${index}.university`}
                                                    component={Inputbox}
                                                    label="University"
                                                    placeholder="Enter University"
                                                />
                                                <Field
                                                    name={`qualifications.${index}.institute`}
                                                    component={Inputbox}
                                                    label="Institute"
                                                    placeholder="Enter Institute"
                                                />
                                                <Field
                                                    name={`qualifications.${index}.year`}
                                                    component={Inputbox}
                                                    label="Passed out Year"
                                                    placeholder="Select Year"
                                                    type="number"
                                                />
                                                
                                                {/* File Upload (uses standard input) */}
                                                <div className={styles.formGroup}>
                                                    <label>Upload Certificate</label>
                                                    <input
                                                        id={`qualifications.${index}.certificate`}
                                                        name={`qualifications.${index}.certificate`}
                                                        type="file"
                                                        hidden
                                                        onChange={(e) => setFieldValue(`qualifications.${index}.certificate`, e.currentTarget.files[0])}
                                                    />
                                                    <label htmlFor={`qualifications.${index}.certificate`} className={styles.uploadButton}>
                                                        <UploadIcon /> Upload File
                                                    </label>
                                                    {values.qualifications[index].certificate && (
                                                        <span className={styles.fileName}>{values.qualifications[index].certificate.name}</span>
                                                    )}
                                                    <ErrorMessage name={`qualifications.${index}.certificate`} component="div" className={styles.error} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className={styles.addButtonContainer}>
                                        <button type="button" className={styles.addButton} onClick={() => push(initialQualification)}>
                                            <AddIcon /> Add Qualification
                                        </button>
                                    </div>
                                </>
                            )}
                        </FieldArray>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default QualificationForm;