import React from 'react'
import { type TodoId, type TodoCompleted, type Todo as TodoType } from "../types";



interface Props extends TodoType {
    onToggleCompletedTodo: ({id, completed}: TodoId & TodoCompleted) => void;
  onRemoveTodo: ({id}: TodoId) => void;
}

export const Todo: React.FC<Props> = ({ title, completed, id, onRemoveTodo, onToggleCompletedTodo }) => {
    const handleChangeCheckbox = (event: React.ChangeEvent<HTMLInputElement>): void => {
        onToggleCompletedTodo({id, completed: event.target.checked})
    }   
  return (
    <div className='view'>
      <input className='toggle'
       type='checkbox'
       checked={completed}
        onChange={handleChangeCheckbox}
        />
     <label>{title}</label>
        <button 
        className='destroy'
         onClick={() => onRemoveTodo({id})}></button>
     </div>
    
  );
};