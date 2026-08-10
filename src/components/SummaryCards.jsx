function SummaryCards({ workouts }) {
const today = new Date().toISOString().split("T")[0];

const todayWorkouts = workouts.filter(
(workout) => workout.date === today
);

const caloriesToday = todayWorkouts.reduce(
(total, workout) => total + workout.calories,
0
);

const exerciseTimeToday = todayWorkouts.reduce(
(total, workout) => total + workout.duration,
0
);

return ( <div className="summary-grid"> <div className="summary-card"> <span className="summary-icon">🏋️</span> <p>Today's Workouts</p> <h2>{todayWorkouts.length}</h2> </div>


  <div className="summary-card">
    <span className="summary-icon">🔥</span>
    <p>Calories Burned</p>
    <h2>{caloriesToday}</h2>
  </div>

  <div className="summary-card">
    <span className="summary-icon">⏱️</span>
    <p>Exercise Time</p>
    <h2>{exerciseTimeToday} min</h2>
  </div>

  <div className="summary-card">
    <span className="summary-icon">📊</span>
    <p>Total Workouts</p>
    <h2>{workouts.length}</h2>
  </div>
</div>


);
}

export default SummaryCards;
