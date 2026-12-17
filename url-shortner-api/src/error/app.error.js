export class AppError extends Error{
  constructor(message, status = 500){
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.isOperational = true;
  }
}


export class ValidationError extends AppError {
  constructor(message = "Invalid request"){
    super(message, 400);
  }
}


export class NotFoundError extends AppError {
  constructor(message = "Not found"){
    super(message, 404);
  }
}


export class ConflictError extends AppError {
  constructor(message = "Resource already exists") {
    super(message, 409);
  }
}

export class ExpiredError extends AppError {
  constructor(message = "Expired"){
    super(message, 410);
  }
}