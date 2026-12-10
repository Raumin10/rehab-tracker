// Creating the exercise data
export const initialExercises = [
    {
        id: "ex-001",
        name: "Straight Leg Raises",
        category: "Strengthening",
        bodyRegion: "Knee",
        equipment: "None",
        sets: 3,
        reps: 10,
        instructions: "Lie on your back with one knee bent. Keep the opposite leg straight and lift it slowly towards the ceiling.",
        completed: false
    },
    {
        id: "ex-002",
        name: "Bridges",
        category: "Strengthening",
        bodyRegion: "Hip",
        equipment: "None",
        sets: 3,
        reps: 10,
        instructions: "Lie on your back with knees bent. Lift your hips up while keeping your trunk controlled.",
        completed: false
    },
    {
        id: "ex-003",
        name: "Supine Heel Slides",
        category: "Mobility",
        bodyRegion: "Knee",
        equipment: "None",
        sets: 2,
        reps: 15,
        instructions: "Lie on your back, place one heel on a towel or pillowcase, then slowly slide that heel toward your body, then return.",
        completed: false
    },
    {
        id: "ex-004",
        name: "Standing Calf Raises",
        category: "Strengthening",
        bodyRegion: "Ankle",
        equipment: "None",
        sets: 3,
        reps: 15,
        instructions: "Stand with support nearby. Slowly rise up onto your tippy-toes and lower with control throughout.",
        completed: false
    },
    {
        id: "ex-005",
        name: "Single Leg Balance",
        category: "Balance",
        bodyRegion: "Ankle",
        equipment: "None",
        sets: 3,
        reps: 30,
        instructions: "Stand near a stable support surface and maintain balance on one leg.",
        completed: false
    },
    {
        id: "ex-006",
        name: "Seated Hamstring Stretch",
        category: "Stretching",
        bodyRegion: "Hamstring",
        equipment: "Chair",
        sets: 2,
        reps: 30,
        instructions: "Sitting in a chair, keep one knee bent and straighten the other. Prop the straight leg on a stool. Slowly lean your trunk forward until you feel a gentle stretch the back of the thigh of the straight leg without forcing the movement.",
        completed: false
    }
];

initialExercises.forEach(function(exercise) {
    console.log(exercise.name);
    console.log(exercise.category);
});