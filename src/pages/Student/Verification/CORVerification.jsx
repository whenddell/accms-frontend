import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UploadCloud, 
  CheckCircle2, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Clock, 
  AlertCircle, 
  FileText,
  Lock
} from 'lucide-react';
import styles from './CORVerification.module.css';

const STEPS = [
  { id: 1, title: 'Student Number' },
  { id: 2, title: 'Upload COR' },
  { id: 3, title: 'System Validation' },
  { id: 4, title: 'Credential Verification' },
  { id: 5, title: 'Create Account' },
  { id: 6, title: 'Access Dashboard' }
];

const CORVerification = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [studentNo, setStudentNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Checking student information...');
  const [isTouched, setIsTouched] = useState(false);

  // Simple validation for Batangas State U student numbers
  // Assuming format like 20-12345
  const isValidFormat = /^\d{2}-\d{5}$/.test(studentNo);
  const showInvalid = isTouched && studentNo.length > 0 && !isValidFormat;
  const showValid = isTouched && isValidFormat;

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!isValidFormat) return;
      setLoading(true);
      setLoadingText('Checking student information...');
      setTimeout(() => {
        setLoading(false);
        setCurrentStep(2);
      }, 1000);
    } else if (currentStep === 2) {
      setLoading(true);
      setLoadingText('Uploading document...');
      setTimeout(() => {
        setCurrentStep(3); // System Validation
        setLoadingText('Validating with Batangas State University registry...');
        setTimeout(() => {
          setCurrentStep(4); // Credential Verification
          setLoadingText('Verifying credentials...');
          setTimeout(() => {
            setLoading(false);
            setCurrentStep(5); // Success / Create Account
          }, 1500);
        }, 1500);
      }, 1000);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const renderStepContent = () => {
    if (loading) {
      return (
        <div className={styles.loadingState}>
          <div className={styles.spinner}></div>
          <h2 className={styles.formTitle}>{loadingText}</h2>
          <p className={styles.formDesc}>Please don't close this window.</p>
        </div>
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <>
            <div className={styles.formArea}>
              <div className={styles.formHeader}>
                <div className={styles.formIcon}>
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h2 className={styles.formTitle}>Enter Student Number</h2>
                  <p className={styles.formDesc}>Provide your official Batangas State University Student Number to begin verification.</p>
                </div>
              </div>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>Student Number *</label>
                <div className={styles.inputWrapper}>
                  <input 
                    type="text" 
                    className={`${styles.input} ${showInvalid ? styles.invalid : ''} ${showValid ? styles.valid : ''}`} 
                    placeholder="20-12345"
                    value={studentNo}
                    onChange={(e) => setStudentNo(e.target.value)}
                    onBlur={() => setIsTouched(true)}
                  />
                  {showValid && <CheckCircle2 size={20} className={`${styles.validationIcon} ${styles.valid}`} />}
                  {showInvalid && <AlertCircle size={20} className={`${styles.validationIcon} ${styles.invalid}`} />}
                </div>
                
                <div className={styles.helperText}>
                  {showInvalid ? (
                    <span className={styles.errorText}>Please enter a valid student number.</span>
                  ) : isTouched && studentNo.length === 0 ? (
                    <span className={styles.errorText}>Student Number is required.</span>
                  ) : (
                    <span>Use your official BSU Student Number.</span>
                  )}
                  <span>Example: 21-04567</span>
                </div>
              </div>
              
              <div className={styles.actionGroup}>
                <button 
                  className={styles.btnSecondary} 
                  onClick={() => navigate('/')}
                >
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  className={styles.btnPrimary} 
                  disabled={!isValidFormat}
                  onClick={handleNextStep}
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className={styles.infoPanel}>
              <div className={styles.infoCard}>
                <h4 className={styles.infoCardTitle}>Requirements</h4>
                <div className={styles.infoList}>
                  <div className={styles.infoItem}><CheckCircle2 size={16} className={styles.infoIcon} /> Valid COR</div>
                  <div className={styles.infoItem}><CheckCircle2 size={16} className={styles.infoIcon} /> Active Enrollment</div>
                  <div className={styles.infoItem}><CheckCircle2 size={16} className={styles.infoIcon} /> Student Number</div>
                </div>
              </div>
              
              <div className={styles.infoCard}>
                <h4 className={styles.infoCardTitle}>Estimated Time</h4>
                <div className={styles.infoItem}><Clock size={16} className={styles.infoIcon} style={{color: 'var(--color-gray-500)'}}/> 2–3 Minutes</div>
              </div>

              <div className={styles.securityNote}>
                <Lock size={16} className={styles.securityIcon} />
                <span>Your data is encrypted and protected.</span>
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className={styles.formArea}>
              <div className={styles.formHeader}>
                <div className={styles.formIcon}>
                  <FileText size={24} />
                </div>
                <div>
                  <h2 className={styles.formTitle}>Upload COR</h2>
                  <p className={styles.formDesc}>Upload a clear PDF or image of your Certificate of Registration.</p>
                </div>
              </div>
              
              <div className={styles.dragDropArea} onClick={handleNextStep}>
                <UploadCloud size={48} className={styles.uploadIcon} />
                <div className={styles.uploadText}>Click to upload or drag and drop</div>
                <div className={styles.uploadHint}>Accepted: PDF, PNG, JPG (max 5MB)</div>
              </div>
              
              <div className={styles.actionGroup}>
                <button 
                  className={styles.btnSecondary} 
                  onClick={() => setCurrentStep(1)}
                >
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  className={styles.btnPrimary} 
                  onClick={handleNextStep}
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className={styles.infoPanel}>
              <div className={styles.infoCard}>
                <h4 className={styles.infoCardTitle}>Upload Tips</h4>
                <div className={styles.infoList}>
                  <div className={styles.infoItem}>• Ensure all text is readable</div>
                  <div className={styles.infoItem}>• Include all pages if multi-page</div>
                  <div className={styles.infoItem}>• Must be current semester</div>
                </div>
              </div>
            </div>
          </>
        );
      case 5:
      case 6:
        return (
          <div className={styles.successState}>
            <CheckCircle2 size={80} className={styles.successIconLarge} />
            <h2 className={styles.successTitle}>Student Number Verified</h2>
            <p className={styles.formDesc} style={{ marginBottom: '2.5rem', maxWidth: '400px' }}>
              Your academic credentials have been successfully validated. You can now create your account and access the dashboard.
            </p>
            <button className={styles.btnPrimary} onClick={() => navigate('/')} style={{ maxWidth: '300px', margin: '0 auto' }}>
              Continue to Dashboard <ArrowRight size={18} />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.pageContainer}>
      <aside className={styles.stepperSidebar}>
        <div className={styles.brand} onClick={() => navigate('/')}>
          <div className={styles.logoIcon}>AC</div>
          <span className={styles.logoTitle}>ACCMS</span>
        </div>

        <div className={styles.stepperList}>
          {STEPS.map((step) => {
            let status = 'pending';
            if (currentStep === step.id) status = 'active';
            if (currentStep > step.id) status = 'completed';

            return (
              <div key={step.id} className={`${styles.stepItem} ${styles[status]}`}>
                <div className={styles.stepIndicator}>
                  {status === 'completed' ? (
                    <Check size={16} className={styles.stepIndicatorIcon} />
                  ) : status === 'active' ? (
                    <div className={styles.stepIndicatorIcon}></div>
                  ) : null}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.sidebarFooter}>
          <div className={styles.timeEstimate}>
            <Clock size={16} /> Estimated Time: 2–3 minutes
          </div>
          <div className={styles.helpLink}>
            Need help? <a href="#">Contact Job Placement Office</a>
          </div>
        </div>
      </aside>

      <main className={styles.mainContentWrapper}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Verify Your Student Identity</h1>
          <p className={styles.pageSubtitle}>Complete the verification steps below to securely access ACCMS.</p>
          <div className={styles.pageNote}>
            <ShieldCheck size={16} /> Your Certificate of Registration (COR) will only be used for identity and credential verification.
          </div>
        </div>

        <div className={styles.cardContainer}>
          <div className={styles.formCard}>
            {renderStepContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CORVerification;
