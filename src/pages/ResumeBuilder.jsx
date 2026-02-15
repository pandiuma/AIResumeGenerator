import { useState } from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import "../styles/resume.css";

export default function ResumeBuilder() {
    const [data, setData] = useState({});

    return (
        <div className="resume-container">
            <ResumeForm setData={setData} />
            <ResumePreview data={data} />
        </div>
    );
}