import fs from 'fs';

// Function to load notes from the JSON file
const loadNotes = () => {
    try {
        const dataBuffer = fs.readFileSync("notes.json");
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        return([]);
    }
}

// Function to save notes to the JSON file
const saveNotes = (notes)=>{
    const dataJSON = JSON.stringify(notes);
    fs.writeFileSync("notes.json", dataJSON);
}

// Function to add a new note
export const addNote = (title, body) => {
    if(body === undefined) {
        body = "No content";
    }
    
    const notes = loadNotes();
    const duplicateNote = notes.some((note) => note.title === title);
    if(!duplicateNote) {
        notes.push({
            title: title,
            body: body
        });
        saveNotes(notes);
        return {
            success: true,
            message: "Note added successfully"
        }
    }else{
        return {
            success: false,
            message: "Note title already exists"
        }
    }
}

// Function to list all notes
export const listNotes = () => {
    return loadNotes();
}

// Function to read a specific note by title
export const readNote = (title) => {
    const notes = loadNotes();
    const foundNote = notes.find((note) => note.title === title);
    if(foundNote) {
        return {
            success: true,
            note: foundNote
        }
    }else {
        return {
            success: false,
            message: "Note not found"
        }
    }
}

// Function to remove a note by title
export const removeNote = (title) => {
    const notes = loadNotes();
    const filteredNotes = notes.filter((note) => note.title !== title);
    if(notes.length === filteredNotes.length) {
        return {
            success: false,
            message: "Note not found"
        }
    } else {
        saveNotes(filteredNotes);
        return {
            success: true,
            message: "Note removed successfully"
        }
    }
}

//saveNotes([{ title: "Note 1", body: "This is the first note" }]);