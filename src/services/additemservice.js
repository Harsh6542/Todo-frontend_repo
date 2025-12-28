export const addItemToserver = async (task, duedate, priority) => {
  const response = await fetch("http://localhost:3000/api/todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ task, duedate, priority })
  });
  const item = await response.json();
  return mapServerItemToLocalitem(item);
}
export const getItemFromServer = async () => {
  const response = await fetch("http://localhost:3000/api/todo");
  const todoitems = await response.json();
  return todoitems;
}
export const deleteFromServer = async (id) => {
  await fetch(`http://localhost:3000/api/todo/${id}`, {
    method: "DELETE"
  });
  return id;
}

export const deleteCompletedFromServer = async () => {
  await fetch("http://localhost:3000/api/todo/completed", {
    method: "DELETE"
  });
}

export const updateAtServer = async (id) => {
  const response = await fetch(`http://localhost:3000/api/todo/${id}/completed`, {
    method: "PUT",
  });
  const updateditem = await response.json();
  return mapServerItemToLocalitem(updateditem);
}

export const editAtServer = async (id, task, duedate, priority) => {
  const response = await fetch(`http://localhost:3000/api/todo/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ task, duedate, priority })
  });
  const updateditem = await response.json();
  return mapServerItemToLocalitem(updateditem);
}

const mapServerItemToLocalitem = (serverItem) => {
  return {
    id: serverItem._id,
    task: serverItem.task,
    duedate: serverItem.duedate,
    priority: serverItem.priority,
    completed: serverItem.iscompleted,
    createdAt: serverItem.createdAt,
    updatedAt: serverItem.updatedAt
  }
}