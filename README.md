# 🏋️ FitTrack – Fitness Tracker

FitTrack is a simple and user-friendly fitness tracking application built with React. It allows users to record workouts, track calories burned and exercise time, view workout history, and monitor weekly progress.

## ✨ Features

* Add workouts
* Track exercise duration
* Track calories burned
* View today's workout summary
* View total workouts
* View recent workouts
* View complete workout history
* Delete workouts with confirmation
* Save workout data using LocalStorage
* Keep workout data after refreshing the browser
* View weekly calorie progress with a bar chart
* Responsive design for different screen sizes

## 🛠️ Technologies Used

* **React** – Building the user interface and components
* **JavaScript** – Application logic and data handling
* **CSS** – Styling and responsive design
* **Vite** – Development and build tool
* **Recharts** – Weekly progress chart
* **LocalStorage** – Saving workout data in the browser

## 📁 Project Structure


fitness-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── WorkoutForm.jsx
│   │   ├── WorkoutItem.jsx
│   │   ├── WorkoutList.jsx
│   │   ├── SummaryCards.jsx
│   │   └── WeeklyChart.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js


## 📊 Dashboard

The dashboard provides a quick overview of fitness activity:

* Today's workouts
* Calories burned
* Exercise time
* Total workouts
* Recent workouts
* Weekly calorie progress

## 🏃 Add Workout

Users can add a workout by entering:

* Exercise name
* Duration in minutes
* Calories burned

The workout is automatically given the current date and added to the workout list.

## 📋 Workout History

The History page displays all saved workouts.

Each workout shows:

* Exercise name
* Duration
* Calories burned
* Workout date
* Delete option

A confirmation is displayed before deleting a workout to prevent accidental deletion.

## 💾 Data Persistence

FitTrack uses the browser's **LocalStorage** to save workout information.

Because of this, workout data remains available even after refreshing the browser.

## 📈 Weekly Progress Chart

The application uses **Recharts** to display calories burned for each day of the current week.

This helps users understand their weekly fitness activity visually.

## 📱 Responsive Design

The application is designed to work on:

* Desktop
* Tablet
* Mobile

The layout automatically adjusts for smaller screen sizes.

## 🚀 How to Run

### 1. Install dependencies


npm install


### 2. Start the development server


npm run dev


### 3. Open the application

Open the local URL displayed in the terminal, for example:


https://fitness-tracker-nine-opal.vercel.app/


## 🔍 Code Quality

ESLint is included in the project to identify common JavaScript and React coding problems.

Run the lint check with:

npm.cmd run lint


The project currently passes the ESLint check without errors.

## 🎯 Project Goal

The goal of FitTrack is to provide a simple fitness tracking system where users can record their workouts, monitor daily activity, maintain workout history, and visualize weekly progress.

## 👨‍💻 Project Summary

FitTrack demonstrates the use of React components, state management, props, event handling, LocalStorage, form handling, data calculations, responsive CSS, and data visualization with Recharts.
