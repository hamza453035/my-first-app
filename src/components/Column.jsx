import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import Ticket from './Ticket';
import './Column.css';

const Column = ({ column, tickets, index }) => {
    return (
        <Draggable draggableId={column.id} index={index}>
            {(provided) => (
                <div
                    className="column"
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                >
                    <div className="column-header" {...provided.dragHandleProps}>
                        <h2 className="column-title">
                            {column.title}
                            <span className="column-count">{tickets.length}</span>
                        </h2>
                    </div>
                    <Droppable droppableId={column.id} type="ticket">
                        {(provided, snapshot) => (
                            <div
                                className={`column-list ${snapshot.isDraggingOver ? 'is-dragging-over' : ''}`}
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                            >
                                {tickets.map((ticket, index) => (
                                    <Ticket key={ticket.id} ticket={ticket} index={index} />
                                ))}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </div>
            )}
        </Draggable>
    );
};

export default Column;
