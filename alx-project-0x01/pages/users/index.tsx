import UserCard from "@/components/common/UserCard";
import Header from "@/components/layout/Header";
import { UserData } from "@/interfaces";
import { GetStaticProps } from "next";
import UserModal from "@/components/common/UserModal"
import { useState } from "react";

interface UsersPageProps {
  users: UserData[];
}

export const getStaticProps: GetStaticProps<UsersPageProps> = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }
    const users: UserData[] = await response.json();

    return {
      props: {
        users,
      },
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    return {
      props: {
        users: [],
      },
    };
  }
};

const Users: React.FC<UsersPageProps> = ({ users }) => {
  const [isModalOpen, setModalOpen] = useState(false)
  const [user,setUser] = useState<UserData | null>(null)

const handleAddUser = (newUser: UserData) => {
  setUser({...newUser, id: users.length + 1})
}

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-4">
        <div className="flex justify-between">
          <h1 className="text-2xl font-semibold">Users</h1>
          <button 
          onClick={()=> setModalOpen(true)}
          className="bg-blue-700 px-4 py-2 rounded-full text-white"
          >Add User</button>
          <div className="grid grid-cols-3 gap-2">
            {users && users.length > 0 ? (
              users.map((user: UserData) => (
                <UserCard key={user.id} user={user} />
              ))
            ) : (
              <p>No users found.</p>
            )}
          </div>
        </div>
      </main>
       {
        isModalOpen && (
          <UserModal onClose={()=> setModalOpen(false)} onSubmit={()=> setModalOpen(false)}/>
        )
       }

    </div>
  );
};

export default Users;