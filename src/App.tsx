import { useState } from 'react'
import { Todos } from './components/Todos'
import { Footer } from './components/Footer'
import { Header } from './components/Heade'
import type { FilterValue, TodoId, Todo as TodoType } from './types'
import { TODO_FILTERS } from './consts'


const mockTodos = [
  {
    id: '1',
    title: 'Ver Twitch de midu',
    completed: true,
  },
  {
    id: '2',
    title: 'Aprender React con TypeScript',
    completed: false,
  },
  {
    id: '3',
    title: 'Sacar ticket de la miduFest',
    completed: false,
  },
]

const App = (): React.ReactElement => {
  const [todos, setTodos] = useState(mockTodos)
  const [filterSelected, setFilterSelected] = useState<FilterValue>(TODO_FILTERS.ALL)
 
  const handleRemoveTodo = ({id}: TodoId): void => {
    const newTodos = todos.filter(todo => todo.id !== id)
   setTodos(newTodos)
  }

  const handleCompleted = (
    {id, completed}: Pick<TodoType, 'id' | 'completed'>
  ): void => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          completed
        }
      }
      return todo
    })
    setTodos(newTodos)
   }
   const handleFilterChange = (filter: FilterValue): void => {
    setFilterSelected(filter)
   }

 
   const activeCount = todos.filter(todo => !todo.completed).length
   const completedCount = todos.length - activeCount

   const filteredTodos = todos.filter(todo => {
    if (filterSelected === TODO_FILTERS.ACTIVE) return !todo.completed
    if (filterSelected === TODO_FILTERS.COMPLETED) return todo.completed
    return todo
   })

  const handleAddTodo = ({title}: {title: string}): void => {
    const newTodo = { id: crypto.randomUUID(), title, completed: false }
    setTodos([...todos, newTodo])
  }

  return (
    <div className='todoapp'>
      <Header onAddTodo={handleAddTodo} />
      <Todos
      onToggleCompletedTodo={handleCompleted}
      onRemoveTodo={handleRemoveTodo}
      todos={filteredTodos} />
      <Footer
        activeCount={activeCount}
        completedCount={completedCount}
        filtersSelected={filterSelected}
        handleFilterChange={handleFilterChange}
        onClearCompleted={() => setTodos(todos.filter(todo => !todo.completed))}
      />
    </div>
  )
}

export default App
