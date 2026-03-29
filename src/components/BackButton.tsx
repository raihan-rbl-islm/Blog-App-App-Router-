"use client";
import { useRouter } from "next/navigation";
export default function BackButton() {
    const router = useRouter();
    return (
        <button
            onClick={() => router.back()}
            style={{
                cursor: "pointer",
                padding: "0.5rem 1rem",
                marginTop: "2rem",
            }}
        >
            Go Back
        </button>
    );
}
