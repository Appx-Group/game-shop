export const metadata = {
    title: "Crowd Runner",
    description: "A 3D crowd runner game",
};

export default function CrowdRunnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div
            style={{
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
                background: "#000",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 9999,
            }}
        >
            {children}
        </div>
    );
}
