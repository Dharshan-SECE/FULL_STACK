import { useState } from "react";
import { ai } from "../services/StudentAPI";

function AI() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    const ask = async () => {
        if (!question.trim()) return;
        const result = await ai(question);
        setAnswer(result.answer);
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
            <button className="rounded bg-blue-600 px-4 py-2 text-white" onClick={ask}>Ask</button>
            {answer && <p className="mt-5 rounded bg-gray-100 p-4">{answer}</p>}
        </div>
    );
}

export default AI;