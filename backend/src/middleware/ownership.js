import Task from "../models/Task.js";

export const checkTaskOwnership = async (req, res, next) => {
  try {
    // If no ID in params (for GET all tasks), skip ownership check
    if (!req.params.id) {
      return next();
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      const err = new Error("Task Not Found");
      err.status = 404;
      return next(err);
    }

    // Admin can access all tasks
    if (req.user.role === "admin") {
      return next();
    }

    // Check if task belongs to the authenticated user
    if (task.user.toString() !== req.user._id.toString()) {
      const err = new Error("Forbidden: You can only access your own tasks");
      err.status = 403;
      return next(err);
    }

    next();
  } catch (err) {
    next(err);
  }
};