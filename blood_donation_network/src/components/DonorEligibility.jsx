import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertCircle, Heart } from 'lucide-react';
import './DonorEligibility.css';

const DonorEligibility = () => {
  const [formData, setFormData] = useState({
    gender: 'Male',
    lastDonationDate: '',
    age: '',
    weight: '',
    feelingUnwell: false,
    antibiotics: false,
    tattooPiercing: false,
    pregnancy: false,
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const checkEligibility = () => {
    const reasons = [];
    
    // 1. Check Age
    const ageNum = parseInt(formData.age);
    if (formData.age === '' || isNaN(ageNum)) {
      reasons.push('Please enter your age.');
    } else if (ageNum < 18 || ageNum > 65) {
      reasons.push('Age must be between 18 and 65 years.');
    }

    // 2. Check Weight
    const weightNum = parseFloat(formData.weight);
    if (formData.weight === '' || isNaN(weightNum)) {
      reasons.push('Please enter your weight.');
    } else if (weightNum < 50) {
      reasons.push('Weight must be at least 50 kg (110 lbs) to safely donate blood.');
    }

    // 3. Check Last Donation Date
    if (formData.lastDonationDate) {
      const lastDonDate = new Date(formData.lastDonationDate);
      const today = new Date();
      
      const diffMonths = (today.getFullYear() - lastDonDate.getFullYear()) * 12 + (today.getMonth() - lastDonDate.getMonth());
      const requiredGapMonths = formData.gender === 'Male' ? 3 : 4;
      
      if (diffMonths < requiredGapMonths) {
          reasons.push(`Based on your gender (${formData.gender}), you must wait ${requiredGapMonths} months between donations. It has been approximately ${diffMonths} month(s) since your last donation.`);
      }
    }

    // 4. Health Conditions
    if (formData.feelingUnwell) reasons.push('You must be feeling completely well and healthy on the day of donation.');
    if (formData.antibiotics) reasons.push('You cannot donate if you are currently on antibiotics or have finished a course within the last 7 days.');
    if (formData.tattooPiercing) reasons.push('You must wait at least 6 months after getting a tattoo or body piercing before donating.');
    if (formData.gender === 'Female' && formData.pregnancy) reasons.push('You cannot donate while pregnant or within 6 months after giving birth.');

    if (reasons.length > 0) {
      setResult({ eligible: false, reasons });
    } else {
      setResult({ eligible: true, reasons: [] });
    }
  };

  // Evaluate on every relevant change if fields are partially filled, but maybe a submit button is better.
  useEffect(() => {
    // Only automatically calculate if they entered age and weight
    if (formData.age && formData.weight) {
        checkEligibility();
    } else {
        setResult(null); // hide result if cleared
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData]);

  return (
    <div className="eligibility-container animate-fade-in">
      <div className="eligibility-card glass-panel hover-lift">
        <div className="eligibility-header">
          <Heart size={48} className="text-primary mx-auto mb-2 animate-pulse" style={{ margin: '0 auto', display: 'block' }} />
          <h2>Donor Eligibility Check</h2>
          <p>Quickly verify if you are eligible to donate blood today.</p>
        </div>

        <form className="eligibility-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="input-group">
                <label className="input-label">Age</label>
                <input 
                  type="number" 
                  name="age" 
                  className="input-field" 
                  placeholder="e.g. 25" 
                  value={formData.age} 
                  onChange={handleChange} 
                />
             </div>
             <div className="input-group">
                <label className="input-label">Weight (kg)</label>
                <input 
                  type="number" 
                  name="weight" 
                  className="input-field" 
                  placeholder="e.g. 60" 
                  value={formData.weight} 
                  onChange={handleChange} 
                />
             </div>
          </div>

          <div className="input-group">
            <label className="input-label">Gender (for donation date interval)</label>
            <div className="radio-group">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Male" 
                  checked={formData.gender === 'Male'} 
                  onChange={handleChange} 
                />
                Male
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Female" 
                  checked={formData.gender === 'Female'} 
                  onChange={handleChange} 
                />
                Female
              </label>
            </div>
          </div>

          <div className="input-group">
              <label className="input-label">Last Donation Date (leave blank if first time)</label>
              <input 
                type="date" 
                name="lastDonationDate" 
                className="input-field" 
                value={formData.lastDonationDate} 
                onChange={handleChange} 
              />
          </div>

          <div className="input-group">
            <label className="input-label">Health & Lifestyle Checklist</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input type="checkbox" name="feelingUnwell" checked={formData.feelingUnwell} onChange={handleChange} />
                Are you feeling unwell today (fever, cold, sore throat)?
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="antibiotics" checked={formData.antibiotics} onChange={handleChange} />
                Have you taken antibiotics in the past 7 days?
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="tattooPiercing" checked={formData.tattooPiercing} onChange={handleChange} />
                Have you had a tattoo, semi-permanent makeup, or body piercing in the last 6 months?
              </label>
              {formData.gender === 'Female' && (
                <label className="checkbox-label">
                  <input type="checkbox" name="pregnancy" checked={formData.pregnancy} onChange={handleChange} />
                  Are you currently pregnant or have you given birth in the last 6 months?
                </label>
              )}
            </div>
          </div>
        </form>

        {result && (
          <div className={`result-badge animate-zoom-in ${result.eligible ? 'result-eligible' : 'result-not-eligible'}`}>
             {result.eligible ? (
               <>
                 <ShieldCheck size={48} className="result-icon mx-auto" />
                 <h3>Eligible to donate now!</h3>
                 <p>Everything looks great. You meet the basic requirements to donate blood.</p>
               </>
             ) : (
               <>
                 <AlertCircle size={48} className="result-icon mx-auto" />
                 <h3>Not eligible right now</h3>
                 <p>You currently do not meet the criteria to donate due to the following reasons:</p>
                 <div className="result-reasons">
                   <ul>
                     {result.reasons.map((reason, idx) => (
                       <li key={idx}>{reason}</li>
                     ))}
                   </ul>
                 </div>
               </>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorEligibility;
