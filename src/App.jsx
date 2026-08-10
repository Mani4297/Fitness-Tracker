import { useEffect, useState } from "react";
import "./App.css";

import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import SummaryCards from "./components/SummaryCards";
import WeeklyChart from "./components/WeeklyChart";

function App() {
const [activePage, setActivePage] = useState("dashboard");

const [workouts, setWorkouts] = useState(() => {
const savedWorkouts = localStorage.getItem("workouts");


if (savedWorkouts) {
  return JSON.parse(savedWorkouts);
}

return [];


});

useEffect(() => {
localStorage.setItem("workouts", JSON.stringify(workouts));
}, [workouts]);

function addWorkout(newWorkout) {
setWorkouts((currentWorkouts) => [
...currentWorkouts,
newWorkout,
]);


setActivePage("dashboard");


}

function deleteWorkout(workoutId) {
setWorkouts((currentWorkouts) =>
currentWorkouts.filter(
(workout) => workout.id !== workoutId
)
);
}

return ( <div className="app">


  <header className="topbar">

    <div className="logo">
      <span className="logo-icon">🏋️</span>
      <span>FitTrack</span>
    </div>

    <nav className="navigation">

      <button
        className={
          activePage === "dashboard"
            ? "nav-button active"
            : "nav-button"
        }
        onClick={() => setActivePage("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={
          activePage === "add"
            ? "nav-button active"
            : "nav-button"
        }
        onClick={() => setActivePage("add")}
      >
        Add Workout
      </button>

      <button
        className={
          activePage === "history"
            ? "nav-button active"
            : "nav-button"
        }
        onClick={() => setActivePage("history")}
      >
        History
      </button>

    </nav>

  </header>

  <main className="main-content">

    {activePage === "dashboard" && (
      <section>

        <h1>Good morning 👋</h1>

        <p className="subtitle">
          Keep moving. Keep improving.
        </p>

        <SummaryCards workouts={workouts} />

        {/* Weekly Progress */}

        <div className="section-card">

          <div className="section-heading">

            <div>
              <h2>Weekly Progress</h2>

              <p>
                Calories burned throughout the week
              </p>
            </div>

          </div>

          <WeeklyChart workouts={workouts} />

        </div>

        {/* Recent Workouts */}

        <div className="section-card">

          <div className="section-heading">

            <div>
              <h2>Recent Workouts</h2>

              <p>
                Your latest fitness activities
              </p>
            </div>

            <button
              className="small-button"
              onClick={() => setActivePage("add")}
            >
              + Add Workout
            </button>

          </div>

          <WorkoutList
            workouts={workouts.slice(-3).reverse()}
            onDeleteWorkout={deleteWorkout}
          />

        </div>

      </section>
    )}

    {activePage === "add" && (
      <section>

        <h1>Add Workout</h1>

        <p className="subtitle">
          Record your workout details.
        </p>

        <div className="section-card">

          <WorkoutForm
            onAddWorkout={addWorkout}
          />

        </div>

      </section>
    )}

    {activePage === "history" && (
      <section>

        <h1>Workout History</h1>

        <p className="subtitle">
          View and manage your previous workouts.
        </p>

        <div className="section-card">

          <WorkoutList
            workouts={[...workouts].reverse()}
            onDeleteWorkout={deleteWorkout}
          />

        </div>

      </section>
    )}

  </main>

</div>


);
}

export default App;
