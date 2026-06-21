import chalk from "chalk";
import { listNotes, readNote, removeNote, addNote } from "./notes.js";

const command = process.argv[2];

// Add a new note
if(command === "add") {
    const title = process.argv[3];
    const body = process.argv.slice(4).join(" ");
    const result = addNote(title, body);
    console.log(chalk.green(result.message));
}else if(command === "list") {
// Display the list of notes
    const notes = listNotes();
    console.log(chalk.blue("Your notes:"));
    notes.forEach((note, index) => {
        console.log(chalk.green(`${index + 1}. ${note.title}`));
    });
}else if(command === "read") {
// Read a specific note by title
    const title = process.argv[3];
    const result = readNote(title);
    if(result.success) {
        console.log(chalk.green(`Title: ${result.note.title}\nBody: ${result.note.body}`));
    }else {
        console.log(chalk.red(result.message));
    }

}else if(command === "remove") {
// Remove a note by title
    const title = process.argv[3];
    const result = removeNote(title);
    const color = result.success ? chalk.green : chalk.red;
    console.log(color(result.message));    
}else {
    console.log(chalk.red("Invalid command. Please use 'add', 'list', 'read', or 'remove'."));
}


