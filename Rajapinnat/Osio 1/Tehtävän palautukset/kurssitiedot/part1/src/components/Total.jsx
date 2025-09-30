const Total = ({parts}) => {
  const countExercises = (parts) => {
    const exercises = parts.map(part => part.exercises)
    console.log(exercises)
let sum = 0; 
for (let i = 0; i < exercises.length; i++){
  sum = sum + exercises[i];
}
return sum;
  }
  return (
    <div>
    Total of exercises {countExercises(parts)}
    </div>  
  )
}
export default Total;