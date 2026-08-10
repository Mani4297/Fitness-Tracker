import { useState } from "react";

function WorkoutForm({ onAddWorkout }) {
const [exercise, setExercise] = useState("");
const [duration, setDuration] = useState("");
const [calories, setCalories] = useState("");
const [date, setDate] = useState(
new Date().toISOString().split("T")[0]
);

function handleSubmit(event) {
event.preventDefault();


if (!exercise || !duration || !calories || !date) {
  alert("Please fill in all fields.");
  return;
}

const newWorkout = {
  id: Date.now(),
  exercise: exercise.trim(),
  duration: Number(duration),
  calories: Number(calories),
  date: date,
};

onAddWorkout(newWorkout);

setExercise("");
setDuration("");
setCalories("");
setDate(new Date().toISOString().split("T")[0]);


}

return ( <form className="workout-form" onSubmit={handleSubmit}>


  <div className="form-row">

    <div className="form-group">
      <label>Exercise</label>

      <input
        type="text"
        placeholder="Example: Running"
        value={exercise}
        onChange={(event) => setExercise(event.target.value)}
      />
    </div>

    <div className="form-group">
      <label>Workout Date</label>

      <input
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
      />
    </div>

  </div>

  <div className="form-row">

    <div className="form-group">
      <label>Duration (minutes)</label>

      <input
        type="number"
        placeholder="30"
        value={duration}
        onChange={(event) => setDuration(event.target.value)}
        min="1"
      />
    </div>

    <div className="form-group">
      <label>Calories Burned</label>

      <input
        type="number"
        placeholder="250"
        value={calories}
        onChange={(event) => setCalories(event.target.value)}
        min="1"
      />
    </div>

  </div>

  <button
    type="submit"
    className="add-workout-button"
  >
    + Add Workout
  </button>

</form>


);
}

export default WorkoutForm;
