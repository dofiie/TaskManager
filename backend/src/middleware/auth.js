import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const requireAuth = async (req, res, next) => {
    const header = req.headers['authorization'] || req.headers['Authorization'];

    if(!header || !header.startsWith('Bearer ')) {
        const err = new Error('Authorization header missing or malformed');
        err.status = 401;
        return next(err);
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId);
        if (!user) {
            const err = new Error('User not found');
            err.status = 401;
            return next(err);
        }
        req.user = user;
        req.userId = decoded.userId;
        next();
    } catch (err) {
        const authError = new Error('Invalid token');
        authError.status = 401;
        next(authError);
    }
};