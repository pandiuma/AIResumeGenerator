import html2pdf from "html2pdf.js";

export default function ResumePreview({ data }) {
    const downloadPDF = () => {
        html2pdf().from(document.getElementById("resume")).save();
    };

    return (
        <div>
            <div id="resume" className="box">
                <h1>{data?.name || "Your Name"}</h1>
                <h3>Skills</h3>
                <p>{data?.skills}</p>
                <h3>Experience</h3>
                <p>{data?.experience}</p>
            </div>

            <button onClick={downloadPDF}>Download PDF</button>
        </div>
    );
}