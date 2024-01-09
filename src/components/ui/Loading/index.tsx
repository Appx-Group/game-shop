import "./styles.scss";

export function Loading() {
    return (
        <>
            {/* to take up space while loading */}
            <main></main>

            <div className="loading">
                <div className="loading__circle loading__circle--outer">
                    <div className="loading__circle loading__circle--inner"></div>
                </div>
            </div>
        </>
    );
}
