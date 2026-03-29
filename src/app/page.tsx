import Card from "../components/Card";
import axios from "axios";
export const dynamic = "force-dynamic";

type Blog = {
    id: string;
    title: string;
    date: string;
    content: string;
};

export async function getData() {
    return (await axios.get<Blog[]>(`http://localhost:3001/blogs`)).data;
}

export default async function Home() {
    const renderedAt = new Date().toLocaleTimeString();
    const data = await getData();

    return (
        <div
            style={{
                backgroundColor: "var(--bg)",
                color: "var(--text)",
                minHeight: "100vh",
            }}
        >
            <div
                style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}
            >
                <h1 style={{ textAlign: "center" }}>Raihan's Blogs</h1>
                <p
                    style={{
                        textAlign: "center",
                        opacity: 0.6,
                        fontSize: "0.8rem",
                    }}
                >
                    Rendered at: {renderedAt}
                </p>

                <div style={{ marginTop: "2rem" }}>
                    {data.map((item, index) => (
                        <Card
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            date={item.date}
                            content={item.content}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
