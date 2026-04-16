class UserRepository {
  constructor() {
    this.users = [
      { id: '1', name: 'Sam', email: 'sam@example.com' }
    ];
  }

  async findAll() {
    return this.users;
  }

  async findById(id) {
    return this.users.find((user) => user.id === id) || null;
  }

  async create(data) {
    const newUser = {
      id: String(this.users.length + 1),
      ...data
    };

    this.users.push(newUser);
    return newUser;
  }
}

export default new UserRepository();
