import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const createUser = async (req, res, next) => {
    try {
        const userData = { ...req.body };
        
        // Hash password if provided
        if (userData.password) {
            const salt = await bcrypt.genSalt(10);
            userData.password = await bcrypt.hash(userData.password, salt);
        }
        
        const user = await User.create(userData);
        
        // Remove password from response
        const userResponse = user.toObject();
        delete userResponse.password;
        
        res.status(201).json(userResponse);
    }
    catch (err) {
        next(err)
    }
}

export const getAllUsers = async (req, res, next) => {
    try {
        //Pagination /tasks?page=1&limit=10
        const page = Math.max(parseInt(req.query.page || "1",10),1);
        const limit = Math.min(
            Math.max(parseInt(req.query.limit || "10",10),1),
        100,)

        const skip = (page - 1)* limit;

        //filtering
        const filter = {};
        if (req.query.role)
            filter.role = req.query.role;
        if (req.query.email)
            filter.email = req.query.email;

        //sorting

        const allowedSortFields = new Set(['name', 'email', 'createdAt']);
        //user?sortBy=name&order=ASC

        const sortBy = allowedSortFields.has(req.query.sortBy) 
        ? req.query.sortBy
        : "createdAt";
        const order = (req.query.order || "desc").toLowerCase() === "asc" ? 1 : -1;
        const sort = { [sortBy]: order };
       
        const [users, total] = await Promise.all([
            User.find(filter).sort(sort).skip(skip).limit(limit).select('-password'),
            User.countDocuments(filter)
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
            users
        });
    }
    catch (err) {
        next(err)
    }
}

//. 


export const updateUser = async (req, res, next) => {
    try {
        const userData = { ...req.body };
        
        // Hash password if being updated
        if (userData.password) {
            const salt = await bcrypt.genSalt(10);
            userData.password = await bcrypt.hash(userData.password, salt);
        }
        
        const user = await User.findByIdAndUpdate(req.params.id, userData, { 
            new: true,
            select: '-password' // Exclude password from response
        });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.status(200).json(user);
    }
    catch (err) {
        next(err)
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    }
    catch (err) {
        next(err)
    }
}   

