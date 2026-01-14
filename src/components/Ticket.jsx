import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import './Ticket.css';

const Ticket = ({ ticket, index }) => {
    return (
        <Draggable draggableId={ticket.id} index={index}>
            {(provided, snapshot) => (
                <div
                    className={`ticket ${snapshot.isDragging ? 'is-dragging' : ''}`}
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={provided.draggableProps.style}
                >
                    <div className="ticket-content">
                        {ticket.content}
                    </div>
                    <div className="ticket-footer">
                        <span className="ticket-id">{ticket.id.substring(0, 4)}</span>
                    </div>
                </div>
            )}
        </Draggable>
    );
};

export default Ticket;
