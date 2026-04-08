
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
const BlogDetails = async ({ params }) => {
    
    const res = await params;
const { blogdetails: blogId } = res;
    const blog = blogs.find(blog => blog.id === parseInt(blogId));
    // console.log("Show me params", blogId);

    return (
        <div>
            <div className="h2 text-xl">Blog Details coming soon</div>
            {
                blog && (
                    <div className="border p-4 mb-4">
                        <h3 className="text-xl font-bold">{blog.title}</h3>
                        <p>{blog.description}</p>
                        <p className="text-sm text-gray-500">Author: {blog.author}</p>
                    </div>
                )
            }
        </div>
    );
};

export default BlogDetails;