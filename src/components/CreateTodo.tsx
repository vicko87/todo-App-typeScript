import type { TodoTitle } from "../types";
import { useState } from 'react';

interface Props {
    onAddTodo: ({title}: TodoTitle) => void;
}


export const CreateTodo: React.FC<Props> = ({onAddTodo}) => {
    const [inputValue, setInputValue] = useState('');
  return (
    <input
      className='new-todo'
      value={inputValue}
      onChange={(event) => setInputValue(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          onAddTodo({ title: inputValue });
          setInputValue('');
        }
      }}
      placeholder="Que quieres hacer?"
      autoFocus
    />
  )
}