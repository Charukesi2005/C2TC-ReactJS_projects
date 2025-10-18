import React, { useState, useEffect } from 'react';
import './PlacementForm.css';

const PlacementForm = ({ fetchPlacements, editingPlacement, setEditingPlacement }) => {
  const [studentName, setStudentName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [driveDate, setDriveDate] = useState('');
  const [location, setLocation] = useState('');
  const [packageOffered, setPackageOffered] = useState('');

  useEffect(() => {
    if (editingPlacement) {
      setStudentName(editingPlacement.studentName || '');
      setCompanyName(editingPlacement.companyName || '');
      setJobRole(editingPlacement.jobRole || '');
      setDriveDate(editingPlacement.driveDate || '');
      setLocation(editingPlacement.location || '');
      setPackageOffered(editingPlacement.packageOffered || '');
    } else {
      setStudentName('');
      setCompanyName('');
      setJobRole('');
      setDriveDate('');
      setLocation('');
      setPackageOffered('');
    }
  }, [editingPlacement]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Build placement payload
    const placement = {
      studentName,
      companyName,
      jobRole,
      driveDate,
      location,
      packageOffered,
    };

    try {
      if (editingPlacement && editingPlacement.id !== undefined && editingPlacement.id !== null) {
        // Use string concatenation instead of template literals to avoid backtick mistakes
        await fetch('http://localhost:8080/placements/' + editingPlacement.id, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement),
        });
      } else {
        await fetch('http://localhost:8080/placements', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement),
        });
      }

      if (typeof fetchPlacements === 'function') fetchPlacements();
      if (typeof setEditingPlacement === 'function') setEditingPlacement(null);
    } catch (error) {
      console.error('Error saving placement:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingPlacement ? 'Edit Placement' : 'Add Placement'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Student Name"
          required
        />
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="Company Name"
          required
        />
        <input
          type="text"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
          placeholder="Job Role"
          required
        />
        <input
          type="date"
          value={driveDate}
          onChange={(e) => setDriveDate(e.target.value)}
          required
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          required
        />
        <input
          type="number"
          step="0.01"
          value={packageOffered}
          onChange={(e) => setPackageOffered(e.target.value)}
          placeholder="Package Offered (LPA)"
          required
        />
        <button type="submit">{editingPlacement ? 'Update Placement' : 'Add Placement'}</button>
      </form>
    </div>
  );
};

export default PlacementForm;