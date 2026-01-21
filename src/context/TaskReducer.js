export const taskReducer=(state,action)=>{
    switch(action.type){
        case"SET_TASKS":
        return action.payload;
         case"ADD_TASK":
        return [action.payload,...state];
        case"DELETE_TASK":
        return state.filter(task=>task.id!==action.payload)
        case "TOGGLE_STATUS":
      return state.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    default:
      return state;
    }

}