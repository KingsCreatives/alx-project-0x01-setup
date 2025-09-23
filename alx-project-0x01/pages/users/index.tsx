import UserCard from "@/components/common/UserCard";
import Header from "@/components/layout/Header";
import { UserProps } from "@/interfaces";
import { GetStaticProps } from "next";

interface UsersPageProps {
  users: UserProps[];
}

export const getStaticProps: GetStaticProps<UsersPageProps> = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }
    const users: UserProps[] = await response.json();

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
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-4">
        <div className="flex justify-between">
          <h1 className="text-2xl font-semibold">Users</h1>
          <div className="grid grid-cols-3 gap-2">
            {users && users.length > 0 ? (
              users.map((user: UserProps) => (
                <UserCard key={user.id} user={user} />
              ))
            ) : (
              <p>No users found.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Users;