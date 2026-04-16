import userService from '../services/user.service.js';

export async function getUsers(req, res, next) {
  try {
    const users = await userService.getAll();
    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await userService.getById(req.params.id);
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
}

export async function createUser(req, res, next) {
  try {
    const createdUser = await userService.create(req.body);
    res.status(201).json({
      success: true,
      data: createdUser
    });
  } catch (error) {
    next(error);
  }
}
