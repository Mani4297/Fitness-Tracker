import WorkoutItem from "./WorkoutItem";

function WorkoutList({ workouts, onDeleteWorkout }) {
if (workouts.length === 0) {
return ( <div className="empty-workouts">
     <h3>No workouts yet</h3>
      <p>Add your first workout to start tracking your progress.</p>
       </div>
);
}

return ( <div className="workout-list">
{workouts.map((workout) => ( <WorkoutItem
       key={workout.id}
       workout={workout}
       onDeleteWorkout={onDeleteWorkout}
     />
))} </div>
);
}

export default WorkoutList;
