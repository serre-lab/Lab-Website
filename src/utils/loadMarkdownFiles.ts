/** Register resource URLs up front, fetching each article only when visited. */
export function loadMarkdownFiles() {
    const files = import.meta.glob<string>("/src/markdown-pages/**/*.md", {
        query: "?raw",
        import: "default",
    });
    return Object.entries(files).map(([file, load]) => ({
        path: file.replace(/^\/src\/markdown-pages/, "").replace(/\.md$/, ""),
        load,
    }));
}
