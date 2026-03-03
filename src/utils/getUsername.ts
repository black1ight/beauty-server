export const getUsername = (email: string) => {
  return email.split('@')[0];
};
