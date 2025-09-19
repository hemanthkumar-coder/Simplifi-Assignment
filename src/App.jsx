import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "./components/Loader/Loader";
import UserCard from "./components/Card/UserCard";
import { Row, Col } from "antd";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  useEffect(() => {
    async function getUsers() {
      try {
        setIsLoading(true);
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (response.status === 200) {
          setUsers(response.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
    getUsers();
  }, []);
  if (isLoading) return <Loader />;

  return (
    <div className="home-container">
      {users.map((user) => (
        <UserCard
          userDetails={user}
          key={user.id}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default App;
