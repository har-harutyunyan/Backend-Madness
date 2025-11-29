class User {
    constructor(name, role) {
      this.name = name;
      this.role = role;
    }
  }
  
  function validateUser(user) {
    if (!user || !user.name || !user.role) {
      return false;
    }
    return ROLES.includes(user.role);
  }
  
  const ROLES = ["student", "admin"];

  module.exports = {
    User,
    validateUser,
    ROLES,
  };
  