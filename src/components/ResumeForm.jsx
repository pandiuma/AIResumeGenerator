import { useState } from "react";

export default function ResumeForm({ setData }) {
    const [form, setForm] = useState({
        name: "",
        skills: "",
        experience: "",
    });

    const handleChange = (e) => {
        const updated = { ...form, [e.target.name]: e.target.value };
        setForm(updated);
        setData(updated);
    };

    return (
        <div className="box">
            <h2>Resume Details</h2><br/>
            <input name="name" placeholder="Full Name" onChange={handleChange} /><br /><br />
            <input name="skills" placeholder="Skills" onChange={handleChange} /><br /><br />
            <textarea
                name="experience"
                placeholder="Experience"
                onChange={handleChange}
            />
        </div>
    );
}