import { Box, Button } from "@mui/material";
import React, { use } from "react";
import useHabitStore from "../store/store";

const HabitList = () => {
  const { habits, removeHabit, toggleHabitCompletion } = useHabitStore();

  const today = new Date().toISOString().split("T")[0];
  return (
    <Box>
      {habits.map((habit) => (
        <Box
          key={habit.id}
          sx={{
            padding: 2,
            border: "1px solid #ccc",
            marginBottom: 2,
            marginTop: 2,
            borderRadius: 1,
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>{habit.name}</h3>
          <p>Frequency: {habit.frequency}</p>
          <p>Created At: {new Date(habit.createdAt).toLocaleDateString()}</p>
          <p>Completed Dates: {habit.completedDates.join(", ") || "None"}</p>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              marginTop: 1,
            }}
          >
            <Button
              variant="outlined"
              color={
                habit.completedDates.includes(today) ? "success" : "primary"
              }
              onClick={() => toggleHabitCompletion(habit.id, today)}
            >
              {habit.completedDates.includes(today)
                ? "Completed"
                : "Mark Complete"}
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => removeHabit(habit.id)}
            >
              Remove
            </Button>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default HabitList;
