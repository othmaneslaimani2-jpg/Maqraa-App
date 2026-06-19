const fs = require('fs');
const https = require('https');

// Read credentials from .env.example
const envFile = fs.readFileSync('./jira-mcp-node/.env.example', 'utf-8');
const getEnv = (key) => {
    const match = envFile.match(new RegExp(`${key}=(.*)`));
    return match ? match[1].trim() : null;
};

// Clean the URL properly (handling the full URL provided)
let JIRA_URL = getEnv('JIRA_URL');
try {
    const urlObj = new URL(JIRA_URL);
    JIRA_URL = urlObj.origin; // e.g. https://othmaneslaimani2.atlassian.net
} catch (e) {
    JIRA_URL = JIRA_URL.replace(/\/$/, '');
}

const JIRA_EMAIL = getEnv('JIRA_EMAIL');
const JIRA_API_TOKEN = getEnv('JIRA_API_TOKEN');

const PROJECT_KEY = 'MAQ'; // As per your Jira link

const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');

// We exclude the Epics since they were already created successfully.
// We are using 'Tâche' instead of 'Task' for French localization in Jira.
const tasks = [
    // --- Epic 1 Tasks ---
    {
        summary: "Initialize React Native Expo Project",
        description: "Create the base project with the correct architectural structure (strict UI / logic / state separation).",
    },
    {
        summary: "Configure Zustand Store",
        description: "Set up Zustand for local state management. Create basic store structures (books, stats, user profile).",
    },
    {
        summary: "Set up Local Persistence (AsyncStorage)",
        description: "Configure local persistence using AsyncStorage to securely save books, stats, and session history locally.",
    },
    {
        summary: "Configure Multilingual Support (i18n)",
        description: "Setup support for Arabic (RTL), French, and Amazigh (Tamazight). Ensure UI correctly flips for Arabic RTL.",
    },
    {
        summary: "Apply Visual Identity Theme",
        description: "Configure the global design tokens/color palette (Majorelle blue, terracotta, mint green) inspired by Moroccan zellige.",
    },
    
    // --- Epic 2 Tasks ---
    {
        summary: "Generate Library UI (via Google Stitch)",
        description: "Generate the layout and visual components for the Dashboard (book list, progress ring, quick stats, filters). Constraint: No logic.",
    },
    {
        summary: "Implement Book List Logic",
        description: "Connect the generated UI to the Zustand store. Fetch books and display them in a FlatList with cover, title, author, language, and status.",
    },
    {
        summary: "Implement Annual Objective Logic",
        description: "Calculate progress (books read / goal of the year) from local state and pass it to the animated ring component.",
    },
    {
        summary: "Implement Quick Stats Calculation",
        description: "Calculate and pass total books, pages read, and books completed this month to the UI.",
    },
    {
        summary: "Implement Search and Filters",
        description: "Add logic to filter the FlatList by status, language, or search text (title/author).",
    },
    {
        summary: "Implement Add Book Functionality",
        description: "Add manual entry form logic for a new book, including taking a cover photo using the device camera.",
    },

    // --- Epic 3 Tasks ---
    {
        summary: "Generate Book Details UI (via Google Stitch)",
        description: "Generate UI for the detail view, animated progress bar/ring, reading stopwatch, and stats counters. Constraint: No logic.",
    },
    {
        summary: "Implement Book Detail Logic",
        description: "Fetch and display specific book details from the store (cover, title, author, pages, language, status, rating).",
    },
    {
        summary: "Implement Reading Progress Logic",
        description: "Add logic to update the current page, recalculate progress percentage, and trigger the animated progress UI.",
    },
    {
        summary: "Implement Reading Stopwatch",
        description: "Create logic for the reading session timer (start, pause, stop) and trigger haptic feedback upon actions.",
    },
    {
        summary: "Implement Animated Counters Logic",
        description: "Update pages read and reading time iteratively for a smooth visual increment effect.",
    },
    {
        summary: "Implement Book Status Management",
        description: "Add logic to switch book status to 'in progress' or 'completed' when pages reach the maximum.",
    },

    // --- Epic 4 Tasks ---
    {
        summary: "Generate Stats & Profile UI (via Google Stitch)",
        description: "Generate layout for profile picture, cumulative stats, history list, and simple bar chart. Constraint: No logic.",
    },
    {
        summary: "Implement Profile Picture Management",
        description: "Use expo-camera and expo-image-picker to take/choose a profile picture and save it locally.",
    },
    {
        summary: "Implement Cumulative Stats Calculation",
        description: "Calculate total books, pages, reading time, and reading streak (consecutive days) dynamically from the store.",
    },
    {
        summary: "Implement Reading History Logic",
        description: "Fetch and display previous reading sessions in a FlatList with an appearance animation.",
    },
    {
        summary: "Implement Completed Books Chart",
        description: "Format data to display completed books per month on an animated bar chart (without external chart libraries).",
    },
    {
        summary: "Implement Deletion Management",
        description: "Add logic to delete a book or a specific reading session from history and update AsyncStorage.",
    }
];

const issueUpdates = tasks.map(task => ({
    fields: {
        project: { key: PROJECT_KEY },
        summary: task.summary,
        description: {
            type: "doc",
            version: 1,
            content: [
                {
                    type: "paragraph",
                    content: [
                        {
                            type: "text",
                            text: task.description
                        }
                    ]
                }
            ]
        },
        issuetype: { name: "Tâche" } // Changed from "Task" to "Tâche" for French Jira
    }
}));

const payload = JSON.stringify({ issueUpdates });

const options = {
    hostname: new URL(JIRA_URL).hostname,
    path: '/rest/api/3/issue/bulk',
    method: 'POST',
    headers: {
        'Authorization': `Basic ${auth}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
    }
};

console.log('Sending tasks to Jira (with type "Tâche")...');

const req = https.request(options, (res) => {
    let responseBody = '';
    res.on('data', (chunk) => responseBody += chunk);
    res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log('Tasks successfully created in Jira!');
            console.log(responseBody);
        } else {
            console.error(`Failed to create tasks. Status Code: ${res.statusCode}`);
            console.error(responseBody);
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(payload);
req.end();
