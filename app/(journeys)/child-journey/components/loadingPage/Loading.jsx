
export default function Loading() {
    return (
        <div className="flex flex-col gap-4 p-2 animate-pulse">
            {/* Navigation skeleton */}
            <div className="flex gap-3 overflow-hidden rounded-xl border border-outline-variant p-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-12 w-28 shrink-0 rounded-xl bg-surface-container"
                    />
                ))}
            </div>

            {/* Cards skeleton */}
            {Array.from({ length: 6 }).map((_, i) => (
                <div
                    key={i}
                    className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container-lowest p-5"
                >
                    <div className="h-5 w-40 rounded-md bg-surface-container" />

                    <div className="h-3 w-full rounded-md bg-surface-container" />
                    <div className="h-3 w-11/12 rounded-md bg-surface-container" />
                    <div className="h-3 w-3/4 rounded-md bg-surface-container" />
                </div>
            ))}
        </div>
    );
}
