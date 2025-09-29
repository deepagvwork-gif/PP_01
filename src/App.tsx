import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { VerificationPage } from './components/auth/VerificationPage';
import { ResetPasswordPage } from './components/auth/ResetPasswordPage';
import { NewPasswordPage } from './components/auth/NewPasswordPage';
import { Dashboard } from './components/Dashboard';
import { PropertiesList } from './components/properties/PropertiesList';
import { PropertyDetails } from './components/properties/PropertyDetails';
import { AddProperty } from './components/properties/AddProperty';
import { PaymentHistory } from './components/payments/PaymentHistory';
import { RecordPayment } from './components/payments/RecordPayment';
import { AIReconciliation } from './components/payments/AIReconciliation';
import { DocumentVault } from './components/documents/DocumentVault';
import { DocumentUpload } from './components/documents/DocumentUpload';
import { DocumentViewer } from './components/documents/DocumentViewer';
import { OnboardingWizard } from './components/onboarding/OnboardingWizard';
import { SettingsPage } from './components/settings/SettingsPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        
        {/* Auth routes */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route path="/auth/verify" element={<VerificationPage />} />
        <Route path="/auth/reset" element={<ResetPasswordPage />} />
        <Route path="/auth/new-password" element={<NewPasswordPage />} />
        
        {/* Onboarding route */}
        <Route path="/onboarding" element={<OnboardingWizard />} />
        
        {/* Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Property routes */}
        <Route path="/properties" element={<PropertiesList />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/property/new" element={<AddProperty />} />
        
        {/* Payment routes */}
        <Route path="/payments" element={<PaymentHistory />} />
        <Route path="/payments/record" element={<RecordPayment />} />
        <Route path="/payments/reconcile" element={<AIReconciliation />} />
        
        {/* Document routes */}
        <Route path="/documents" element={<DocumentVault />} />
        <Route path="/documents/upload" element={<DocumentUpload />} />
        <Route path="/documents/view/:id" element={<DocumentViewer />} />
        
        {/* Settings route */}
        <Route path="/settings" element={<SettingsPage />} />
        
        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;