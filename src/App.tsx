import { lazy, Suspense, useEffect, useState } from "react";
import "@mantine/core/styles.css";
import { createTheme, MantineProvider } from "@mantine/core";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { MotionConfig } from "motion/react";

import { Home } from "./pages/Home/Home";
const Research = lazy(() => import("./pages/Research/Research").then(m => ({ default: m.Research })));
const Resources = lazy(() => import("./pages/Resources/Resources").then(m => ({ default: m.Resources })));
// @ts-expect-error Publications is a legacy JavaScript component without a declaration file.
const Publications = lazy(() => import("./pages/Publications/Publications").then(m => ({ default: m.Publications })));
const People = lazy(() => import("./pages/People/People"));
const LabLinks = lazy(() => import("./pages/LabLinks/LabLinks").then(m => ({ default: m.LabLinks })));
const SciComm = lazy(() => import("./pages/SciComm/SciComm").then(m => ({ default: m.SciComm })));

import { Root } from "./components/Root";
import { Links } from "./types";

import MarkdownPage from "./components/MarkdownPage/MarkdownPage";
import { loadMarkdownFiles } from "./utils/loadMarkdownFiles";

const theme = createTheme({
    // Futura PT is served by the Adobe Typekit kit linked in index.html (weights 400 and 700).
    fontFamily: 'futura-pt, "futura-pt-fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    components: {
        // Text: {
        //     defaultProps: {
        //         size: "lg",
        //     }
        // }
        // Title: {
        //     defaultProps: {

        //     }
        // }
    }
});

const staticLinks: Links = {
    internal: [
        { to: "/", label: "Home" },
        { to: "/research", label: "Research" },
        { to: "/publications", label: "Publications" },
        { to: "/people", label: "People" },
        { to: "/resources", label: "Resources" },
        {
            to: "/sci-comm",
            label: "Media",
        },
        { to: "/lab-links", label: "Lab links" },
    ],
    social: [
        { to: "https://x.com/tserre", label: "Twitter" },
        { to: "https://www.linkedin.com/company/serrelab", label: "LinkedIn" },
        { to: "https://bsky.app/profile/thomasserre.bsky.social", label: "Bluesky" },
        { to: "https://www.zotero.org/tserre", label: "Zotero" },
    ],
};

// const toTitleCase = (str: string): string => {
//     return str
//         .replace(/-/g, " ")
//         .replace(/\b\w/g, (char) => char.toUpperCase());
// };

const App = () => {
    const [routes, setRoutes] = useState<{ path: string; content: string }[]>(
        []
    );
    const [links] = useState<Links>(staticLinks);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoutes = async () => {
            const markdownRoutes = await loadMarkdownFiles();

            setRoutes(markdownRoutes);

            setLoading(false);
        };

        fetchRoutes();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    const router = createHashRouter([
        {
            path: "/",
            element: <Root links={links} />,
            children: [
                // Static Routes (lazy-loaded)
                { path: "/", element: <Home /> },
                { path: "/research", element: <Suspense fallback={null}><Research /></Suspense> },
                { path: "/publications", element: <Suspense fallback={null}><Publications /></Suspense> },
                { path: "/people", element: <Suspense fallback={null}><People /></Suspense> },
                { path: "/resources", element: <Suspense fallback={null}><Resources /></Suspense> },
                { path: "/sci-comm", element: <Suspense fallback={null}><SciComm /></Suspense> },


                { path: "/lab-links", element: <Suspense fallback={null}><LabLinks /></Suspense> },

                // Dynamic Markdown Routes
                ...routes.map(({ path, content }) => ({
                    path,
                    element: <MarkdownPage content={content} />,
                })),

                // Catch-all for unknown hash routes
                { path: "*", element: <MarkdownPage content={"# Page not found\n\nThe page you requested does not exist. Return to the [home page](/) or browse our [resources](/resources)."} /> },
            ],
        },
    ]);

    return (
        <MantineProvider theme={theme}>
            {/* Respect the OS "reduce motion" setting for all animations */}
            <MotionConfig reducedMotion="user">
                <RouterProvider router={router} />
            </MotionConfig>
        </MantineProvider>
    );
};

export default App;
