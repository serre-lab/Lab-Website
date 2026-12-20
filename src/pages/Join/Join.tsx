import { Title, Text } from "@mantine/core";
import { HeroBanner } from "../../components/HeroBanner/HeroBanner";
import "../Resources/Resources.css";
import "./Join.css";

const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScyuMwWkJRcb2mr-8VzCihIHCeZ3md4p_z6weIAYeWXWqHFng/viewform";

// Public page for prospective members; moved from the homepage (Thomas, 2026-12-20).
export function Join() {
    return <>
        <HeroBanner title="Join the lab" backgroundImage="/metcalf.webp" />
        <div className="resources-container join-container">
            <Text className="body-text">
                We welcome Brown students, PhD applicants and postdocs who want to study how brains and machines see.
                Start with the research interest form. It takes about 5–10 minutes, with questions tailored to your application.
            </Text>
            <Text className="body-text join-note">
                Please do not email Thomas Serre or lab members to ask about positions. We receive more enquiries than we can answer individually, and the form is how every application is read and considered.
            </Text>
            <p className="join-form-link">
                <a href={FORM_URL} target="_blank" rel="noopener noreferrer">Research interest form<span className="sr-only"> (opens in new tab)</span> →</a>
            </p>

            <section className="join-section" aria-labelledby="join-brown">
                <Title order={2} className="section-title" id="join-brown">Brown students</Title>
                <Text className="body-text">
                    Current Brown undergraduate and master’s students: we encourage you to take CPSY 1291 and/or CPSY 1950. Most Brown students in the lab have taken at least one of these courses, if not both. Tell us about your relevant coursework, prior projects, research interests, and availability in the research interest form. Include your CV, unofficial transcript, and a code sample.
                </Text>
                <Title order={3} className="join-subtitle">Recommended preparation</Title>
                <ul className="join-list">
                    <li>If you have not taken CPSY 1291 or CPSY 1950, you should have rigorous quantitative coursework, including mathematics and at least some machine learning and/or deep learning.</li>
                    <li>Ideally, you will also have coursework in neuroscience, cognitive science, and/or vision.</li>
                    <li>List relevant courses and briefly describe prior course, independent, or research projects, including your own contribution and the methods or tools you used.</li>
                    <li>Tell us which research questions or projects in the lab interest you.</li>
                </ul>
            </section>

            <section className="join-section" aria-labelledby="join-phd">
                <Title order={2} className="section-title" id="join-phd">PhD applicants</Title>
                <Text className="body-text">
                    PhD applicants can apply through cognitive science, computer science, or neuroscience graduate programs. Use the research interest form to introduce your background and interests; it does not replace the formal application.
                </Text>
                <Title order={3} className="join-subtitle">Requirements</Title>
                <ul className="join-list">
                    <li>Strong quantitative skills including math and programming</li>
                    <li>Research experience in NeuroAI, computational neuroscience, vision, or a closely related area</li>
                    <li>An interest in connecting computation with brain function or cognition; prior vision experience is not required</li>
                </ul>
                <Text className="body-text">
                    Due to the large volume of applicants, Thomas Serre can only meet with applicants after they have been invited for an interview.
                </Text>
            </section>

            <section className="join-section" aria-labelledby="join-postdoc">
                <Title order={2} className="section-title" id="join-postdoc">Postdocs</Title>
                <Text className="body-text">
                    We welcome prospective postdocs with backgrounds in NeuroAI, computational neuroscience, AI, or related fields. Prior vision experience is not required. Use the research interest form to share your CV, strongest research contributions, a code sample, and potential start date.
                </Text>
                <Title order={3} className="join-subtitle">Requirements</Title>
                <ul className="join-list">
                    <li>Graduate training in NeuroAI, computational neuroscience, AI, or a related field</li>
                    <li>A strong research record, assessed through the substance of your contributions and publications in your field</li>
                    <li>Expertise relevant to our research, including neural dynamics, recurrent networks, learning, cognition, or vision</li>
                </ul>
            </section>
        </div>
    </>;
}
