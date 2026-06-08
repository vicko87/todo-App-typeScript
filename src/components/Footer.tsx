import React from 'react'
import { type FilterValue } from '../types';
import { Filters } from './Filters'

interface Props {
    activeCount: number;
    completedCount: number;
    filtersSelected: FilterValue;
    handleFilterChange: (filter: FilterValue) => void;
    onClearCompleted: () => void;
}

export const Footer: React.FC<Props> = ({
    activeCount = 0,
    completedCount = 0,
    filtersSelected,
    handleFilterChange,
    onClearCompleted }) => {
    return (
        <footer className='footer'>
            <span className="todo-count">
                <strong>{activeCount}</strong> tareas pendientes
            </span>
            <Filters
                filtersSelected={filtersSelected}
                onFilterChange={handleFilterChange}
            />
            {completedCount > 0 && (
                <button className='clear-completed' onClick={onClearCompleted}>
                    Borrar completados
                </button>
            )}
        </footer>
    );
}
