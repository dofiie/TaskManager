import Task from '../models/Task.js'

export const createTask = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (req.user.role !== "admin") {
      payload.user = req.user._id;
    } else {
      if (!payload.userId) {
        payload.user = req.body.userId || req.user._id;
      } else {
        payload.user = req.body.userId;
      }
    }
    const task = await Task.create(payload);
    const populatedTask = await Task.findById(task._id).populate("user", "name email");
    res.status(201).json(populatedTask);
  } catch (error) {
    next(error);
  }
};

export const getAllTasks = async (req, res, next) => {
    try {
          //Pagination /tasks?page=1&limit=10
          const page = Math.max(parseInt(req.query.page || "1",10),1);
          const limit = Math.min(
              Math.max(parseInt(req.query.limit || "10",10),1),
          100,)
  
          const skip = (page - 1)* limit;
  
          //filtering
            const filter = {};
            if (req.user.role !== "admin") {
              filter.user = req.user._id;
            } else {
              if (req.query.userId) {
                filter.user = req.query.userId;
              }
            }
          if(req.query.status)
            filter.status = req.query.status;
          if(req.query.priority) 
            filter.priority = req.query.priority;
  
          //sorting
  
          const allowedSortFields = new Set(["dueDate", "createdAt", "priority"]);
          //user?sortBy=name&order=ASC
  
          const sortBy = allowedSortFields.has(req.query.sortBy) 
          ? req.query.sortBy
          : "createdAt";
          const order = (req.query.order || "desc").toLowerCase() === "asc" ? 1 : -1;
          const sort = { [sortBy]: order };
         
          const [tasks, total] = await Promise.all([
              Task.find(filter).sort(sort).skip(skip).limit(limit).populate("user", "name email"),
              Task.countDocuments(filter)
          ]);
  
          res.status(200).json({
              page,
              limit,
              total,
              totalPages: Math.ceil(total / limit),
              hasNextPage: page * limit < total,
              hasPrevPage: page > 1,
              sortBy,
              order: order === 1 ? "asc" : "desc",
              filtersApplied: filter,
              tasks
          });
      }
      catch (err) {
          next(err)
      }
  }
export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id).populate('user', 'name email');
        if (!task) {
            const error = new Error('Task not found');
            error.status = 404;
            throw error;
        }
        res.status(200).json(task);
    }
    catch (err) {
        next(err)
    }
}
export const updateTask = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.user.role !== "admin") {
      delete updates.userId;
      delete updates.user;
    } else {
      // If admin is updating userId, map it to user field
      if (updates.userId) {
        updates.user = updates.userId;
        delete updates.userId;
      }
    }
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).populate("user", "name email");
    
    if (!updatedTask) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    }
    catch (err) {
        next(err)
    }
}   
