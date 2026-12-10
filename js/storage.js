import { initialExercises } from "./data.js";

const LIBRARY_KEY = "rehabTrackLibrary";
const PROGRAM_KEY = "rehabTrackProgram";

function isExerciseList(value) {
    return Array.isArray(value) && value.every(function(exercise) {
        return exercise &&
            typeof exercise.id === "string" &&
            typeof exercise.name === "string" &&
            typeof exercise.category === "string" &&
            typeof exercise.bodyRegion === "string" &&
            typeof exercise.equipment === "string" &&
            Number.isFinite(exercise.sets) &&
            Number.isFinite(exercise.reps) &&
            typeof exercise.instructions === "string";
    });
}

// READ: Retrieve the saved library, or seed it with the starter exercises.
export function loadExercises() {
    let savedData;

    try {
        savedData = localStorage.getItem(LIBRARY_KEY);
    } catch (error) {
        console.error("Unable to access the exercise library storage:", error);
        return [...initialExercises];
    }

    if (savedData === null) {
        try {
            saveExercises(initialExercises);
        } catch (error) {
            console.error("Unable to save the starter exercise library:", error);
        }
        return [...initialExercises];
    }

    try {
        const parsedData = JSON.parse(savedData);
        if (isExerciseList(parsedData)) {
            return parsedData;
        }
        throw new Error("Saved exercise library has an invalid format");
    } catch (error) {
        console.error("Unable to load exercises:", error);
        return [...initialExercises];
    }
}

// CREATE / UPDATE / DELETE: Save the exercise library.
export function saveExercises(exercises) {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(exercises));
}

// READ: Retrieve assigned exercise IDs.
export function loadProgram() {
    try {
        const savedData = localStorage.getItem(PROGRAM_KEY);
        if (savedData === null) {
            return [];
        }

        const parsedData = JSON.parse(savedData);
        return Array.isArray(parsedData) &&
            parsedData.every(function(id) {
                return typeof id === "string";
            })
            ? parsedData
            : [];
    } catch (error) {
        console.error("Unable to load program:", error);
        return [];
    }
}

// CREATE / UPDATE / DELETE: Save assigned exercise IDs.
export function saveProgram(program) {
    localStorage.setItem(PROGRAM_KEY, JSON.stringify(program));
}
