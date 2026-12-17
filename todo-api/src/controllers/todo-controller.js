import * as todoService from "../services/todo-service.js";

export async function createTodo (req, res) {
  const {subject, description} = req.body || {};

  if (!subject) {
    return res.status(400).json({ error: "Subject is required" });
  }

  if (typeof subject !== "string" || !subject.trim()){
    return res.status(400).json({ error: "Subject must be a non-empty string" });
  }

  if (description !== undefined) {
    if (typeof description !== "string"){
      return res.status(400).json({ error: "Description must be a string" });
    }
  }

  const todo = await todoService.create(subject?.trim(), description);
  return res.status(201).json({ todo })
}



export async function readTodo(req, res) {
  let {subject, page, limit} = req.query;

  if (page === undefined) {
      page = 1;
    } else {
      if (typeof page !== "string") {
        return res.status(400).json({ error: "page must be a whole number of 1 or more" });
    }

    page = Number(page);

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({ error: "page must be a whole number of 1 or more" });
    }
  }

  if (limit === undefined) {
      limit = 10;
    } else {
      if (typeof limit !== "string") {
        return res.status(400).json({ error: "limit must be a whole number from 1 to 10" });
      }

    limit = Number(limit);

    if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
      return res.status(400).json({ error: "limit must be a whole number from 1 to 10" });
    }
  }

  if (subject !== undefined) {
    if(typeof subject !== "string" || !subject.trim() ){
      return res.status(400).json({ error: "Subject is invalid" });
    }
  }
  
  const todos = await todoService.getTodo(subject?.trim(), page, limit);
  return res.status(200).json(todos);
}



export async function deleteTodo (req, res){
  const action = await todoService.deleteById(req.params.id);

  if (!action) {
    return res.status(404).json({"error":"id not found"});
  }

  return res.sendStatus(204);
}



export async function updateTodo (req, res){
  const {subject, description, completed} = req.body || {};

  if(!subject && !description && !completed){
   return res.status(400).json({error: "Cannot update"})
  }

  if (subject !== undefined) {
    if (typeof subject !== "string" || !subject.trim()){
      return res.status(400).json({ error: "Subject must be a non-empty string" });
    }
  }

  if (description !== undefined) {
    if (typeof description !== "string"){
      return res.status(400).json({ error: "Description must be a string" });
    }
  }

  if (completed !== undefined && typeof completed !== "boolean") {
      return res.status(400).json({ error: "Completion status is wrong" });
  }

  const todo = await todoService.update(req.params.id, subject, description, completed);

  if (!todo) {
    return res.status(404).json({error : "id doesn't exist"})
  }

  return res.status(200).json({ todo })
}



export async function getById(req, res) {
  const todo = await todoService.getById(req.params.id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  return res.status(200).json({ todo });
}