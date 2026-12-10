// Import the functions
import {
    loadExercises,
    saveExercises,
    loadProgram,
    saveProgram
} from "./storage.js";

// Connect the HTML elements
const exerciseList = document.getElementById("exerciseList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const exerciseForm = document.getElementById("exerciseForm");
const formTitle = document.getElementById("formTitle");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");
const programList = document.getElementById("programList");
const resultCount = document.getElementById("resultCount");


// Form fields
const exerciseName = document.getElementById("exerciseName");
const category = document.getElementById("category");
const bodyRegion = document.getElementById("bodyRegion");
const equipment = document.getElementById("equipment");
const sets = document.getElementById("sets");
const reps = document.getElementById("reps");
const instructions = document.getElementById("instructions");

// Initialize application data
let exercises = loadExercises();
let assignedExercises = loadProgram();
let editingExerciseId = null;

// READ - Display all exercises in the library
function renderExercises() {

    exerciseList.replaceChildren();

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    // Filter exercises by search and category
    const filteredExercises = exercises.filter(function(exercise) {

        const matchesSearch =
            exercise.name.toLowerCase().includes(searchTerm) ||
            exercise.bodyRegion.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            exercise.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    resultCount.textContent =
        `${filteredExercises.length} exercises found`;

    if (filteredExercises.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No matching exercises found.";

        exerciseList.appendChild(message);

        return;
    }

    filteredExercises.forEach(function(exercise) {

        const card = document.createElement("article");
        card.className = "exercise-card";

        const title = document.createElement("h3");
        title.textContent = exercise.name;

        const categoryText = document.createElement("p");
        categoryText.textContent = `${exercise.category} · ${exercise.bodyRegion}`;

        const equipmentText = document.createElement("p");
        equipmentText.textContent = `Equipment: ${exercise.equipment}`;

        const dosage = document.createElement("p");
        dosage.textContent = `${exercise.sets} sets × ${exercise.reps} repetitions`;

        const instructionText = document.createElement("p");
        instructionText.textContent = exercise.instructions;

        const actions = document.createElement("div");
        actions.className = "card-actions";
        actions.append(
            createButton("Edit", "edit", exercise.id),
            createButton("Delete", "delete", exercise.id),
            createButton("Assign", "assign", exercise.id)
        );

        card.append(title, categoryText, equipmentText, dosage, instructionText, actions);
        exerciseList.appendChild(card);
    });
}

function createButton(label, action, exerciseId) {

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.action = action;
    button.dataset.id = exerciseId;
    if (action === "delete") {
        button.classList.add("delete-button");
    }
    return button;
}

// CREATE - Add a new exercise
exerciseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const exerciseData = {
        name: exerciseName.value.trim(),
        category: category.value,
        bodyRegion: bodyRegion.value.trim(),
        equipment: equipment.value.trim() || "None",
        sets: Number(sets.value),
        reps: Number(reps.value),
        instructions: instructions.value.trim()
    };

    // Validate form information
    if (
        !exerciseData.name ||
        !exerciseData.category ||
        !exerciseData.bodyRegion ||
        !exerciseData.instructions ||
        !Number.isInteger(exerciseData.sets) ||
        !Number.isInteger(exerciseData.reps) ||
        exerciseData.sets < 1 ||
        exerciseData.reps < 1 ||
        exerciseData.sets > 100 ||
        exerciseData.reps > 1000
    ) {

        alert("Please enter valid exercise information.");
        return;
    }

    if (editingExerciseId) {

        // UPDATE existing exercise
        exercises = exercises.map(function(exercise) {
            if (exercise.id === editingExerciseId) {
                return {
                    ...exercise,
                    ...exerciseData
                };
            }
            return exercise;
        });

    } else {

        // CREATE new exercise
        const newExercise = {
            id: globalThis.crypto && globalThis.crypto.randomUUID
                ? globalThis.crypto.randomUUID()
                : `exercise-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            ...exerciseData,
            completed: false
        };

        exercises.push(newExercise);

    }

    saveExercises(exercises);
    resetForm();
    renderExercises();
    renderProgram();

});

function editExercise(exerciseId) {

    const exercise = exercises.find(function(item) {

        return item.id === exerciseId;
    });

    if (!exercise) {
        return;
    }

    // Populate form fields with existing exercise data
    exerciseName.value = exercise.name;
    category.value = exercise.category;
    bodyRegion.value = exercise.bodyRegion;
    equipment.value = exercise.equipment;
    sets.value = exercise.sets;
    reps.value = exercise.reps;
    instructions.value = exercise.instructions;

    // Remember the exercise being edited
    editingExerciseId = exerciseId;
    formTitle.textContent = "Edit Exercise";
    saveButton.textContent = "Update Exercise";
    cancelButton.hidden = false;
    exerciseForm.scrollIntoView({ behavior: "smooth" });
}

function resetForm() {
    exerciseForm.reset();
    editingExerciseId = null;
    formTitle.textContent = "Add New Exercise";
    saveButton.textContent = "Add Exercise";
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);

// DELETE - Remove an exercise
function deleteExercise(exerciseId) {
    const exercise = exercises.find(function(item) {
        return item.id === exerciseId;
    });

    if (!exercise) {
        return;
    }

    const confirmed = confirm(`Are you sure you want to delete the exercise "${exercise.name}"?`);

    if (!confirmed) {
        return;
    }

    // Remove the exercise from the library
    exercises = exercises.filter(function(item) {
        return item.id !== exerciseId;
    });

    // Also remove the exercise from the assigned program
    assignedExercises = assignedExercises.filter(function(id) {
        return id !== exerciseId;
    });

    saveExercises(exercises);
    saveProgram(assignedExercises);
    if (editingExerciseId === exerciseId) {
        resetForm();
    }
    renderExercises();
    renderProgram();
}

// Connect the exercise buttons using event delegation
exerciseList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");
    if (!button || !exerciseList.contains(button)) {
        return;
    }
    
    const action = button.dataset.action;
    const exerciseId = button.dataset.id;
    if (action === "edit") {
        editExercise(exerciseId);
    }

    if (action === "delete") {
        deleteExercise(exerciseId);
    }

    if (action === "assign") {
        assignExercise(exerciseId);
    }
});

// Implement the search and category filters
searchInput.addEventListener("input", renderExercises);
categoryFilter.addEventListener("change", renderExercises);

//Assign exercises to a patient program
function assignExercise(exerciseId) {
    const exerciseExists = exercises.some(function(exercise) {
        return exercise.id === exerciseId;
    });

    if (!exerciseExists) {
        return;
    }

    if (assignedExercises.includes(exerciseId)) {
        alert("This exercise has already been assigned.");
        return;
    }

    assignedExercises.push(exerciseId);
    saveProgram(assignedExercises);
    renderProgram();
}

//Display the assigned exercises
function renderProgram() {
    programList.replaceChildren();

    if (assignedExercises.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No exercises assigned to the program.";
        programList.appendChild(message);
        return;
    }

    assignedExercises.forEach(function(exerciseId) {
        const exercise = exercises.find(function(item) {
            return item.id === exerciseId;
        });

        if (!exercise) {
            return;
        }

        const card = document.createElement("div");
        card.classList.add("program-card");
        const title = document.createElement("h3");
        title.textContent = exercise.name;
        const details = document.createElement("p");
        details.textContent = `${exercise.sets} Sets x ${exercise.reps} Reps`;
        const removeButton = createButton("Remove from Program", "remove-assignment", exerciseId);
        card.append(title, details, removeButton);
        programList.appendChild(card);
    });
}

programList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");
    if (!button || !programList.contains(button)) {
        return;
    }

    if (button.dataset.action === "remove-assignment") {
        const exerciseId = button.dataset.id;
        assignedExercises = assignedExercises.filter(function(id) {
            return id !== exerciseId;
        });

        saveProgram(assignedExercises);
        renderProgram();
    }
});

// Finish application initialization
renderExercises();
renderProgram();