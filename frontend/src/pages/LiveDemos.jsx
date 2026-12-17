import { Fragment, useRef, useState } from "react";
import Footer from "../components/Footer";
import { T } from "../services/translation";
import { GOLD, TEXT } from "../theme/colors";
import { FONT_CINZEL_DECORATIVE, FONT_IM_FELL } from "../theme/fonts";

const demos = [
    {
        name: "Love Vet AI",
        description: "Try a veterinary appointment assistant with text and voice chat, photo text recognition, and short video analysis. The clinic and its data are fictional.",
        example: 'Ask “How should I prepare for a visit?” and open Retrieved sources (RAG) to see the clinic document supplied to the assistant.',
        url: "https://lovevet.goldendragonai.com/chat"
    },
    {
        name: "Food as Healing",
        video: "/food-as-healing-demo.mp4",
        description: "Explore the Food as Healing MVP for food-label and ingredient analysis.",
        example: "Open the demo and upload a photo of a food package to try the existing prototype.",
        url: "/solutions/health-support-ai#demo"
    }
];

function ProjectTrailer({ src }) {
    const player = useRef(null);
    const [started, setStarted] = useState(false);
    return (
        <section aria-labelledby="food-trailer-title" style={{ color: GOLD }}>
            <h2 id="food-trailer-title" style={{ fontFamily: FONT_CINZEL_DECORATIVE }}>
                <T>Food as Healing — Project Promo</T>
            </h2>
            <div style={{ position: "relative", border: "1px solid rgba(216,176,122,0.42)", borderRadius: "16px", overflow: "hidden", background: "#050505" }}>
                <video ref={player} controls playsInline preload="none"
                    poster="/food-as-healing-poster.jpg"
                    aria-label="Food as Healing project promo"
                    onPlay={() => setStarted(true)}
                    style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "contain" }}>
                    <source src={src} type="video/mp4" />
                </video>
                {!started && (
                    <button type="button" onClick={() => { void player.current?.play().catch(() => {}); }}
                        style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", border: "1px solid", borderRadius: "999px", padding: "12px 20px", background: "#160e08", color: GOLD, cursor: "pointer", fontFamily: FONT_CINZEL_DECORATIVE }}>
                        <span aria-hidden="true">▶ </span><T>Watch Project Promo</T>
                    </button>
                )}
            </div>
        </section>
    );
}

export default function LiveDemos() {
    return (
        <main style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #050505, #080603, #050505)", color: TEXT, fontFamily: FONT_IM_FELL }}>
            <section style={{ maxWidth: "960px", margin: "0 auto", padding: "clamp(118px, 14vw, 170px) clamp(20px, 5vw, 64px) 84px" }}>
                <h1 style={{ color: GOLD, fontFamily: FONT_CINZEL_DECORATIVE, textAlign: "center", fontSize: "clamp(30px, 5vw, 58px)", margin: "0 0 48px", textShadow: "0 0 26px rgba(216,176,122,0.30)" }}>
                    <T>Live Demo</T>
                </h1>
                <div style={{ display: "grid", gap: "24px" }}>
                    {demos.map((demo) => (
                        <Fragment key={demo.url}>
                        {demo.video && <ProjectTrailer src={demo.video} />}
                        <article style={{ border: "1px solid rgba(216,176,122,0.25)", borderRadius: "18px", padding: "clamp(22px, 4vw, 40px)", background: "rgba(216,176,122,0.045)", boxShadow: "0 0 26px rgba(216,176,122,0.08)", fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.6 }}>
                            <h2 style={{ color: GOLD, fontFamily: FONT_CINZEL_DECORATIVE, marginTop: 0 }} data-no-translate>{demo.name}</h2>
                            <p><T>{demo.description}</T></p>
                            <p><T>{demo.example}</T></p>
                            <a href={demo.url} style={{ display: "inline-block", color: GOLD, fontFamily: FONT_CINZEL_DECORATIVE, border: "1px solid rgba(216,176,122,0.42)", borderRadius: "12px", padding: "9px 18px", textDecoration: "none", marginTop: "12px" }}>
                                <T>Launch Demo</T>
                            </a>
                        </article>
                        </Fragment>
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
}
