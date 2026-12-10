export const invalidLogins = [
  { name: 'locked out user', username: 'locked_out_user', password: 'secret_sauce', error: 'this user has been locked out' },
  { name: 'wrong password', username: 'standard_user', password: 'wrong_password', error: 'do not match any user' },
  { name: 'blank username', username: '', password: 'secret_sauce', error: 'Username is required' },
  { name: 'blank password', username: 'standard_user', password: '', error: 'Password is required' },
];