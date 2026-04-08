import Link from "next/link";


const UserPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {
                users.map(user =>
                    <div key={user.id} className="card bg-primary text-primary-content w-96">
                        <div className="card-body">
                            <h2 className="card-title">{user.name}</h2>
                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                            <div className="card-actions justify-end">
                                <Link href={`/users/${user.id}`} className="btn btn-primary">
                                    Info
                                </Link>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default UserPage;