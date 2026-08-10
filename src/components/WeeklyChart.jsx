import {
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer,
} from "recharts";

function WeeklyChart({ workouts }) {
const today = new Date();

const currentDay = today.getDay();

const startOfWeek = new Date(
today.getFullYear(),
today.getMonth(),
today.getDate() - currentDay
);

const days = [
"Sun",
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
];

const chartData = days.map((day, index) => {
const workoutDate = new Date(startOfWeek);


workoutDate.setDate(startOfWeek.getDate() + index);

const year = workoutDate.getFullYear();
const month = String(workoutDate.getMonth() + 1).padStart(2, "0");
const date = String(workoutDate.getDate()).padStart(2, "0");

const dateString = `${year}-${month}-${date}`;

const totalCalories = workouts
  .filter((workout) => workout.date === dateString)
  .reduce((total, workout) => {
    return total + Number(workout.calories);
  }, 0);

return {
  day,
  calories: totalCalories,
};


});

return ( <div className="weekly-chart"> <ResponsiveContainer width="100%" height={300}> <BarChart data={chartData}> <CartesianGrid strokeDasharray="3 3" />


      <XAxis dataKey="day" />

      <YAxis />

      <Tooltip />

      <Bar
        dataKey="calories"
        name="Calories Burned"
        radius={[6, 6, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>


);
}

export default WeeklyChart;
