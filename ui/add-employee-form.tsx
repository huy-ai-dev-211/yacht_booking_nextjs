import React, { useState } from 'react';

// Define the type for the form data
interface FormData {
  employeeName: string;
  dateHired: string;
  eligibleRoutes: string[]; // Adjust the type accordingly
  img: string;
}

// Define the type for the response from the API
interface ApiResponse {
  ok: boolean;
  // Add other fields if necessary based on your API response
}

export const AddEmployeeForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    employeeName: '',
    dateHired: '',
    eligibleRoutes: [],
    img: '',
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [confirmationMessage, setConfirmationMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const addEmployee = async (newEmployee: FormData): Promise<void> => {
    setLoading(true);
    try {
      const response = await fetch('/api/add-employee', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEmployee),
      });

      const responseData: ApiResponse = await response.json();

      if (response.ok) {
        setConfirmationMessage('Employee added successfully.');
        window.location.reload();
      } else {
        setErrorMessage('Failed to add employee.');
      }
    } catch (error) {
      console.error('Error adding employee', error);
      setErrorMessage('Failed to add employee.');
    } finally {
      setLoading(false);
      // Clear form data regardless of success or failure
      setFormData({
        employeeName: '',
        dateHired: '',
        eligibleRoutes: [],
        img: '',
      });
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();
    await addEmployee({
      employeeName: formData.employeeName,
      dateHired: formData.dateHired,
      eligibleRoutes: formData.eligibleRoutes,
      img: formData.img,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="employeeName">Employee Name:</label>
        <input
          type="text"
          id="employeeName"
          name="employeeName"
          value={formData.employeeName}
          onChange={handleChange}
        />
      </div>
      {/* Add other fields for dateHired, eligibleRoutes, and img */}
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Employee'}
      </button>
      {confirmationMessage && <div>{confirmationMessage}</div>}
      {errorMessage && <div>{errorMessage}</div>}
    </form>
  );
};

export default AddEmployeeForm;
