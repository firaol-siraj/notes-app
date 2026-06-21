import yargs from "yargs";
import { hideBin } from "yargs/helpers";

import { listNotes, addNote, readNote, removeNote } from "./notes.js";

yargs(hideBin(process.argv))

// Command to list all notes
.command({
    command: "list",
    describe: "List all notes",
    handler: () => {
        const notes = listNotes();
        if(notes.length === 0) {
            console.log("No notes found.");
            return;
        }
        console.log("Your notes:");
        notes.forEach((note, index) => {
            console.log(`${index + 1}. ${note.title}`);
        });
        
    }})

// Command to add a new note
.command({
    command: "add",
    describe: "Add a new note",
    builder: {
        title: {
            describe: "Note title",
            demandOption: true,
            type: "string"
        },
        body: {
            describe: "Note body",
            type: "string"
        }
    },
    handler: (argv) => {
        // Implementation for adding a new note
        const result = addNote(argv.title, argv.body);
        console.log(result.message);
    }
})

// Command to read a specific note by title
.command({
    command: "read",
    describe: "Read a specific note by title",
    builder: {
        title: {
            describe: "Note title",
            demandOption: true,
            type: "string"
        }
    },
    handler: (argv) => {
        // Implementation for reading a specific note by title
        const result = readNote(argv.title);
        if(result.success) {
            console.log(`Title: ${result.note.title}\nBody: ${result.note.body}`);
        }else {
            console.log(result.message);
        }
    }
})

// Command to remove a note by title
.command({
    command: "remove",
    describe: "Remove a note by title",
    builder: {
        title: {
            describe: "Note title",
            demandOption: true,
            type: "string"
        }
    },
    handler: (argv) => {
        // Implementation for removing a note by title
        const result = removeNote(argv.title);
        console.log(result.message);
    }
}).parse();
//import chalk from "chalk";
//import { listNotes, readNote, removeNote, addNote } from "./notes.js";

//const command = process.argv[2];

// Add a new note
/* if(command === "add") {
    const title = process.argv[3];
    const body = process.argv.slice(4).join(" ");
    const result = addNote(title, body);
    console.log(chalk.green(result.message));
} *//* else if(command === "list") {
// Display the list of notes
    const notes = listNotes();
    console.log(chalk.blue("Your notes:"));
    notes.forEach((note, index) => {
        console.log(chalk.green(`${index + 1}. ${note.title}`));
    });
} *//* else if(command === "read") {
// Read a specific note by title
    const title = process.argv[3];
    const result = readNote(title);
    if(result.success) {
        console.log(chalk.green(`Title: ${result.note.title}\nBody: ${result.note.body}`));
    }else {
        console.log(chalk.red(result.message));
    }

} *//* else if(command === "remove") {
// Remove a note by title
    const title = process.argv[3];
    const result = removeNote(title);
    const color = result.success ? chalk.green : chalk.red;
    console.log(color(result.message));    
} *//* else {
    console.log(chalk.red("Invalid command. Please use 'add', 'list', 'read', or 'remove'."));
} */


