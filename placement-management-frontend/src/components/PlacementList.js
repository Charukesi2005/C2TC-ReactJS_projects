import React from "react";
import "./PlacementList.css";

const PlacementList = ({ placements,
    fetchPlacements, setEditingPlacement }) =>
{
    const handleDelete = async (id) => {
        try {
            await
fetch(`http://localhost:8080/placements/${id}`,
    {
        method: 'DELETE',
    });
    fetchPlacements();
 } catch (error) {
   console.error('Error deleting placement:', error);
 }
};
return (
    <div className="placement-list-container">
      <h2>Placement Records</h2>
      {placements.length === 0 ? (
        <p className="no-data">No placement data available.</p>
      ) : (
        <div className="placement-grid">
          {placements.map((placement) => (
            <div key={placement.id} className="placement-card">
              <div className="placement-details">
                <h3>{placement.studentName}</h3>
                <p><strong>Company:</strong> {placement.companyName}</p>
                <p><strong>Role:</strong> {placement.jobRole}</p>
                <p><strong>Date:</strong> {placement.driveDate}</p>
                <p><strong>Location:</strong> {placement.location}</p>
                <p><strong>Package:</strong> {placement.packageOffered} LPA</p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditingPlacement(placement)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(placement.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default PlacementList;