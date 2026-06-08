import React from 'react'
import type { TodoTitle } from "../types";
import { CreateTodo } from './CreateTodo';

interface Props {
    onAddTodo: ({title}: TodoTitle) => void;
}


export const Header: React.FC<Props> = ({onAddTodo}) => {
    return (
        <header className='header'>
            <h1>
                <span style={{
                    background: 'linear-gradient(135deg, #4ecdc4, #44a8a0)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}>todo</span>
                <span style={{
                    background: '#f7b731',
                    color: '#1a1a2e',
                    fontSize: '0.4em',
                    fontWeight: 'bold',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    verticalAlign: 'middle',
                    marginLeft: '6px',
                }}>TS</span>
            </h1>
            <CreateTodo onAddTodo={onAddTodo} />
        </header>
    );
}