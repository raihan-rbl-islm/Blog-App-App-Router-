import BackButton from "@/components/BackButton";
import Navbar from "../../../components/Navbar";
import data from "../../../db.json";
import { notFound } from "next/navigation";

export const revalidate = 10;

export async function generateStaticParams() {
    return data.map((_, index) => ({
        id: index.toString(),
    }));
}

export default async function BlogPost({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const postIndex = parseInt(id, 10);
    const post = data[postIndex];
    const builtAt = new Date().toLocaleTimeString();

    if (!post) {
        notFound();
    }

    return (
        <div
            style={{
                backgroundColor: "var(--bg)",
                color: "var(--text)",
                minHeight: "100vh",
            }}
        >
            <Navbar />
            <div
                style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}
            >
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
        </div>
    );
}
