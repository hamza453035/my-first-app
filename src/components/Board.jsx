import React, { useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import Column from './Column';
import initialData from '../utils/initialData';
import './Board.css';

const Board = () => {
    const [data, setData] = useState(initialData);

    const onDragEnd = (result) => {
        const { destination, source, draggableId, type } = result;

        if (!destination) {
            return;
        }

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        if (type === 'column') {
            const newColumnOrder = Array.from(data.columnOrder);
            newColumnOrder.splice(source.index, 1);
            newColumnOrder.splice(destination.index, 0, draggableId);

            const newState = {
                ...data,
                columnOrder: newColumnOrder,
            };
            setData(newState);
            return;
        }

        const start = data.columns[source.droppableId];
        const finish = data.columns[destination.droppableId];

        if (start === finish) {
            const newTicketIds = Array.from(start.ticketIds);
            newTicketIds.splice(source.index, 1);
            newTicketIds.splice(destination.index, 0, draggableId);

            const newColumn = {
                ...start,
                ticketIds: newTicketIds,
            };

            const newState = {
                ...data,
                columns: {
                    ...data.columns,
                    [newColumn.id]: newColumn,
                },
            };

            setData(newState);
            return;
        }

        // Moving from one list to another
        const startTicketIds = Array.from(start.ticketIds);
        startTicketIds.splice(source.index, 1);
        const newStart = {
            ...start,
            ticketIds: startTicketIds,
        };

        const finishTicketIds = Array.from(finish.ticketIds);
        finishTicketIds.splice(destination.index, 0, draggableId);
        const newFinish = {
            ...finish,
            ticketIds: finishTicketIds,
        };

        const newState = {
            ...data,
            columns: {
                ...data.columns,
                [newStart.id]: newStart,
                [newFinish.id]: newFinish,
            },
        };
        setData(newState);
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="all-columns" direction="horizontal" type="column">
                {(provided) => (
                    <div
                        className="board-container"
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                    >
                        {data.columnOrder.map((columnId, index) => {
                            const column = data.columns[columnId];
                            const tickets = column.ticketIds.map(
                                (ticketId) => data.tickets[ticketId]
                            );

                            return (
                                <Column
                                    key={column.id}
                                    column={column}
                                    tickets={tickets}
                                    index={index}
                                />
                            );
                        })}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext>
    );
};

export default Board;
