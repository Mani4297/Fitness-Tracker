import { useState } from "react";

function WorkoutItem({ workout, onDeleteWorkout }) {
const [showConfirmation, setShowConfirmation] = useState(false);

function formatDate(dateString) {
const [year, month, day] = dateString.split("-");


const date = new Date(
  Number(year),
  Number(month) - 1,
  Number(day)
);

return date.toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});


}

function handleDelete() {
onDeleteWorkout(workout.id);
setShowConfirmation(false);
}

return ( <div className="workout-item">


  <div className="workout-details">

    <h3>{workout.exercise}</h3>

    <p>
      {workout.duration} minutes • {workout.calories} calories
    </p>

    <span>{formatDate(workout.date)}</span>

  </div>

  {!showConfirmation ? (
    <button
      className="delete-button"
      onClick={() => setShowConfirmation(true)}
    >
      Delete
    </button>
  ) : (
    <div className="delete-confirmation">

      <span>Delete this workout?</span>

      <div className="confirmation-buttons">

        <button
          className="cancel-button"
          onClick={() => setShowConfirmation(false)}
        >
          Cancel
        </button>

        <button
          className="confirm-delete-button"
          onClick={handleDelete}
        >
          Delete
        </button>

      </div>

    </div>
  )}

</div>


);
}

export default WorkoutItem;
