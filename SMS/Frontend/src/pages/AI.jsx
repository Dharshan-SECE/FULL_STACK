import { useState } from "react";
import { ai } from "../services/StudentAPI";

function AI() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const ask = async () => {
        if (!question.trim()) return;
        setError("");
        setIsLoading(true);
        try {
            const result = await ai(question);
            setAnswer(result.answer);
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                requestError.message ||
                "Unable to get an answer."
            );
        } finally {
            setIsLoading(false);
        }
    }; 

    return (
        <div className="flex-1 p-7">
            <h1 className="mb-5 text-2xl font-bold">AI Chatbot</h1>
            <input
                className="mr-2 rounded border p-2"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Enter a question"
            />
            <button
                className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
                onClick={ask}
                disabled={isLoading}
            >
                {isLoading ? "Asking..." : "Ask"}
            </button>
            {error && <p className="mt-5 text-red-600" role="alert">{error}</p>}
            {answer && <p className="mt-5 rounded bg-gray-100 p-4">{answer}</p>}
        </div>
    );
}

export default AI;