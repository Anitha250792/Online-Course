import React, { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: "Guest", enrolledCourses: [] });
  const login = (name) => setUser({ ...user, name });
  const enroll = (courseId) => setUser({ ...user, enrolledCourses: [...user.enrolledCourses, courseId] });

  return (
    <UserContext.Provider value={{ user, login, enroll }}>
      {children}
    </UserContext.Provider>
  );
};
