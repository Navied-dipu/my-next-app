import Link from "next/link";


const BlogPage = () => {
    const blogs = [
        {
            id: 1,
            title: "Getting Started with React",
            description: "Learn the basics of React.",
            author: "Dipu"
        },
        {
            id: 2,
            title: "Tailwind CSS Guide",
            description: "Build modern UI with Tailwind.",
            author: "Dipu"
        },
        {
            id: 3,
            title: "Firebase Auth",
            description: "Implement authentication بسهولة.",
            author: "Dipu"
        },
        {
            id: 4,
            title: "Full Stack Project",
            description: "Build a MERN stack project.",
            author: "Dipu"
        }
    ];
    return (
        <div>
            <h2 className="text-2xl">Blog Posts</h2>
            {
                blogs.map(blog => (
                    <div key={blog.id} className="border p-4 mb-4">
                        <h3 className="text-xl font-bold">{blog.title}</h3>
                    <Link href={`/blogs/${blog.id}`}>Show details</Link>
                    </div>)
                )
            }
        </div>
    );
};

export default BlogPage;