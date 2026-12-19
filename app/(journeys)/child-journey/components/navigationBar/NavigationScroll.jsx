
'use client'

import { useEffect, useRef } from 'react'

export default function NavigationScroll({ children, currentStageId }) {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current

        if (!container) return

        const activeItem = container.querySelector('[aria-current="page"]')

        if (activeItem) {
            activeItem.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center',
            })
        }
    }, [currentStageId])

    return (
        <div
            ref={containerRef}
            className="flex w-full items-center justify-start gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-600"
        >
            {children}
        </div>
    )
}
