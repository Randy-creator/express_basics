import userRepository from '../repositories/user.repository.js';
import ApiError from '../utils/ApiError.js';

class UserService {
  async getAll() {
    return userRepository.findAll();
  }

  async getById(id) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    return user;
  }

  async create(payload) {
    if (!payload?.name || !payload?.email) {
      throw new ApiError(400, 'Name and email are required');
    }

    return userRepository.create(payload);
  }
}

export default new UserService();
