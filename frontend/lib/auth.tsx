export const getCurrentUser = () => {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user_nexira");
  return user ? JSON.parse(user) : null;
};
