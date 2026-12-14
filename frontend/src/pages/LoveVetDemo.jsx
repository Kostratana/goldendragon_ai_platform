import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { T } from "../services/translation";
import { GOLD, TEXT } from "../theme/colors";
import { FONT_CINZEL, FONT_IM_FELL } from "../theme/fonts";

const steps = [
    ["Pet intake", "Milo is a three-year-old dog. His owner wants to schedule an annual checkup and has a photo of his vaccination record."],
    ["Visit summary", "The sample case groups Milo’s age, the reason for the visit and the attached record so the clinic can review them together."],
    ["Clinic search", "The owner filters for general veterinary care. In the full application, the clinic directory supplies the matches and the scheduling system checks available times."],
    ["Appointment", "The owner reviews the visit details before confirming. This walkthrough ends here. No appointment has been booked."]
];

const demoUrl = import.meta.env.VITE_LOVE_VET_DEMO_URL?.trim();
const action = { color: GOLD, fontFamily: FONT_CINZEL, background: "transparent",
    border: "1px solid currentColor", padding: "12px 18px", cursor: "pointer", fontSize: "1rem" };

export default function LoveVetDemo() {
    const [index, setIndex] = useState(0);
    const [heading, copy] = steps[index];
    return (
        <div style={{ background: "#080603", color: TEXT, fontFamily: FONT_IM_FELL }}>
            <main style={{ maxWidth: 820, margin: "0 auto", padding: "150px 6vw 80px", fontSize: "1.25rem", lineHeight: 1.55 }}>
                <Link style={{ color: GOLD }} to="/services/portfolio">← <T>Portfolio</T></Link>
                <h1 style={{ fontFamily: FONT_CINZEL, color: GOLD }}>Love Vet AI</h1>
                <p><T>Follow Milo from a routine checkup request to a clinic appointment. This interactive example uses fictional data and sends no information to a clinic.</T></p>
                <section style={{ borderBlock: "1px solid #765735", paddingBlock: 24, marginBlock: 32 }}>
                    <div aria-live="polite" aria-atomic="true">
                        <h2 style={{ color: GOLD }}>{index + 1} / {steps.length} · <T key={heading}>{heading}</T></h2>
                        <p><T key={copy}>{copy}</T></p>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                        {index > 0 && <button type="button" style={action} onClick={() => setIndex(index - 1)}><T>Back</T></button>}
                        <button type="button" style={action} onClick={() => setIndex((index + 1) % steps.length)}>
                            {index === steps.length - 1 ? <T>Start over</T> : <T>Next step</T>}
                        </button>
                    </div>
                </section>
                {demoUrl?.startsWith("https://") && (
                    <a style={action} href={demoUrl} target="_blank" rel="noopener noreferrer"><T>Open Love Vet AI</T> ↗</a>
                )}
            </main>
            <Footer />
        </div>
    );
}
