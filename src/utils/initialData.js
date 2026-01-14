const initialData = {
    tickets: {
        'ticket-1': { id: 'ticket-1', content: 'Set up Vite project' },
        'ticket-2': { id: 'ticket-2', content: 'Design simple board layout' },
        'ticket-3': { id: 'ticket-3', content: 'Implement Drag and Drop' },
        'ticket-4': { id: 'ticket-4', content: 'Refactor into components' },
        'ticket-5': { id: 'ticket-5', content: 'Add ticket creation' },
    },
    columns: {
        'column-1': {
            id: 'column-1',
            title: 'To Do',
            ticketIds: ['ticket-1', 'ticket-2', 'ticket-3', 'ticket-4'],
        },
        'column-2': {
            id: 'column-2',
            title: 'In Progress',
            ticketIds: ['ticket-5'],
        },
        'column-3': {
            id: 'column-3',
            title: 'Done',
            ticketIds: [],
        },
    },
    // Facilitate ordering of columns
    columnOrder: ['column-1', 'column-2', 'column-3'],
};

export default initialData;
