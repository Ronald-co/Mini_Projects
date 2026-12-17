import fs from "fs/promises";
import crypto from "crypto";
const FILE = "todos.txt";

//QUEUE FUNCTION
let queue = Promise.resolve();

function withLock (task){
  const result = queue.then(task);
  queue = result.catch(() => {});
  return result;
}



async function writeTodos(todos) {
  const tmp = FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(todos, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}



export function create(subject, description) {
  return withLock( async () => {
    let id = crypto.randomUUID();

    const data = {
      id,
      subject,
      description, 
      completed: false,
      createdAt: new Date().toISOString()
    };

    const todos = await getAll();
    todos.push(data);

    await writeTodos(todos);  
    return data;
  })
}



async function read() {
  let todos;

  try {
    const raw = await fs.readFile(FILE, "utf-8");
    todos = raw.trim() ? JSON.parse(raw) : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
  return todos
}



export async function getTodo(subject, page, limit){
  const allTodos = await getAll();
  let result;
  
  if (subject) {
     result = allTodos.filter((todo) =>
      todo.subject?.toLowerCase().includes(subject.toLowerCase())
    );
  }

  let response = result || allTodos;

  //pagination logic

  const start = (page - 1) * limit;
  const todos = response.slice(start, start + limit);
  const total = response.length;
  const totalPages = Math.ceil((response.length)/limit);

  return {todos, page, limit, total, totalPages};
}



export function deleteById (id){
  return withLock (async () => {
    const todos = await getAll();

    const result = todos.filter((todo) => {
      return todo.id !== id;
    });

    if (todos.length === result.length) {
      return false;
    }

    await writeTodos(result); 
    return true;
  })
}



export function update (id, subject, description, completed){
  return withLock  ( async () => {
    const todos = await getAll();

    const requiredTodo = todos.find((todo) => {
      return  todo.id === id;
    });

    if(!requiredTodo){
      return false;
    }

    if(subject !== undefined){
      requiredTodo.subject = subject.trim();
    }
    
    if (description !== undefined) {
      requiredTodo.description = description;
    }

    if (completed !== undefined) {
      requiredTodo.completed = completed;
    }
  
    requiredTodo.updatedAt = new Date().toISOString();

    await writeTodos(todos);
    return requiredTodo;
  })
}



export async function getAll (){
  return await read();
}



export async function getById (id){
  const todos = await getAll();

  const requiredTodo = todos.find((todo) => {
    return todo.id === id;
  });

  if (!requiredTodo) {
    return false;
  }

  return requiredTodo;
}


