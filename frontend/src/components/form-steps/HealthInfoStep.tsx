import React from 'react';
import { FormField } from '../ui/FormField';
import { Button } from '../ui/Button';
import { FormData } from '../../hooks/useInsuranceForm';

interface HealthInfoStepProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const HealthInfoStep: React.FC<HealthInfoStepProps> = ({ 
  formData, 
  updateFormData, 
  onNext, 
  onBack 
}) => {
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.height || formData.height < 100 || formData.height > 250) {
      newErrors.height = 'Please enter a valid height between 100 and 250 cm';
    }
    if (!formData.weight || formData.weight < 30 || formData.weight > 250) {
      newErrors.weight = 'Please enter a valid weight between 30 and 250 kg';
    }
    if (formData.children === undefined || formData.children < 0) {
      newErrors.children = 'Please enter a valid number of children';
    }
    if (!formData.smoker) {
      newErrors.smoker = 'Please select smoking status';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Health Information</h2>
      
      <div className="mb-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <p className="text-blue-700 text-sm">
            Your health details help us determine the most accurate premium estimate. 
            All information is kept confidential and secure.
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <FormField
          label="Height (cm)"
          error={errors.height}
          type="number"
          id="height"
          name="height"
          value={formData.height || ''}
          onChange={(e) => updateFormData({ height: Number(e.target.value) })}
          min={100}
          max={250}
          required
          placeholder="Enter your height in centimeters"
        />
        <FormField
          label="Weight (kg)"
          error={errors.weight}
          type="number"
          id="weight"
          name="weight"
          value={formData.weight || ''}
          onChange={(e) => updateFormData({ weight: Number(e.target.value) })}
          min={30}
          max={250}
          required
          placeholder="Enter your weight in kilograms"
        />
        <FormField
          label="Number of Children"
          error={errors.children}
          type="number"
          id="children"
          name="children"
          value={formData.children === undefined ? '' : formData.children}
          onChange={(e) => updateFormData({ children: Number(e.target.value) })}
          min={0}
          max={10}
          required
          placeholder="Enter number of children"
        />
        <FormField
          label="Smoking Status"
          error={errors.smoker}
          id="smoker"
          name="smoker"
          type="select"
          value={formData.smoker || ''}
          onChange={(e) => updateFormData({ smoker: e.target.value })}
          required
          options={[
            { value: '', label: 'Select status' },
            { value: 'yes', label: 'Smoker' },
            { value: 'no', label: 'Non-smoker' },
            { value: 'other', label: 'Other' }
          ]}
        />
      </div>
      
      <div className="mt-8 flex justify-between">
        <Button type="button" variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button type="submit">
          Continue
        </Button>
      </div>
    </form>
  );
};