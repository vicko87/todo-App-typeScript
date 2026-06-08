import React from 'react'
import { FILTERS_BUTTONS } from "../consts";
import type { FilterValue } from "../types";

interface Props {
    filtersSelected: FilterValue;
    onFilterChange: (filter: FilterValue) => void;
}

export const Filters: React.FC<Props> = ({ filtersSelected, onFilterChange }) => {
    return (
        <ul className='filters'>
            {Object.entries(FILTERS_BUTTONS).map(([key, { href, literal }]) => {
                const isSelected = key === filtersSelected;
                const className = isSelected ? 'selected' : '';
                return (
                    <li key={key}>
                        <a
                            href={href}
                            className={className}
                            onClick={(e) => { e.preventDefault(); onFilterChange(key as FilterValue); }}
                        >{literal}</a>
                    </li>
                );
            })}
        </ul>
    );
}
