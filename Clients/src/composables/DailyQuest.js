// This file will contain the logic for the DailyQuest component
import {  ref  } from 'vue';

// The DailyQuest component will be responsible for displaying the user's daily goals and allowing them to mark them as completed or failed
export function DailyQuestSys () {
  // UserGoals in a scope array within the dsa in it....
  const goalsList = ref([
    {Name: 'Improve Awareness', Time: '8: 45 am'}, 
    {Name: 'Read', Time: '7 : 30 am'}, 
  ]);
  
  // Display a copy of Goals from the DB and Show it to the user in a List
  const userGoals = () => {
    return [...goalsList]
  };

  // add created Goal to the goalsList
  const addGoal = (goal) => {
    goalsList.push(goal)
    // const response = async () => {  // fetch the  userGoals from the DB 
    // } 
    // try {
      //   const data = await response; // 
    // }
    // catch (error) {
    // return the modified error back to user
    // }
  };
  
  // Remove specific Goal from the array list
  const removeGoal = (goal) => {
    goalsList.splice(goal)
  };

  // Show the only achieved Goals from the array
  const archived = () => {
    goalsList.filter()
  };

  
  // Upon checking everyGoal it updates it's status according to the 
  const goalStatus = async () => {
    
  };

  return {
    addGoal,
    removeGoal,
    archived,
    userGoals,
  };
};
export default DailyQuestSys;