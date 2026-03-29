import BackButton from "@/components/BackButton";
import { notFound } from "next/navigation";
import axios from "axios";

type Blog = {
    id: string;
    title: string;
    date: string;
    content: string;
};

export const revalidate = 10;

export async function generateStaticParams() {
    const data = await axios.get<Blog[]>(`http://localhost:3001/blogs`);
    return data.data.slice(0, 10).map((blog) => ({ id: blog.id.toString() }));
}

export async function getBlog(postIndex: number) {
    try {
        const data = await axios.get<Blog>(
            `http://localhost:3001/blogs/${postIndex}`,
        );
        return data.data;
    } catch (error) {
        return null;
    }
}

export default async function BlogPost({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const postIndex = parseInt(id, 10);
    const post = await getBlog(postIndex);
    const builtAt = new Date().toLocaleTimeString();

    if (!post) {
        notFound();
    }

    return (
        <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
            <h1>{post.title}</h1>
            <p style={{ color: "var(--text)", opacity: 0.7 }}>
                {new Date(post.date).toLocaleDateString()}
            </p>
            <div style={{ marginTop: "2rem", lineHeight: "1.6" }}>
                {post.content}
            </div>

            <p
                style={{
                    opacity: 0.6,
                    fontSize: "0.8rem",
                    marginTop: "3rem",
                }}
            >
                Page built at: {builtAt} (ISR: 10s)
            </p>
            <div>
                <BackButton />
            </div>
        </div>
    );
}
