
import React from 'react'
import Link from 'next/link'
import NavigationScroll from '../../../pregnancy-journey/components/navigationBar/NavigationScroll'

export default async function NavigationBar({ currentStageId }) {
    const rawData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/growth`
    )

    const data = await rawData.json()

    return (
        <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-4 md:p-7">
            <NavigationScroll currentStageId={currentStageId}>
                {data.map((item) => {
                    const isActive =
                        currentStageId != null &&
                        String(item.id) === String(currentStageId)

                    return (
                        <Link
                            aria-current={isActive ? 'page' : undefined}
                            href={`/child-journey/${item.id}`}
                            key={item.id}
                            className={
                                isActive
                                    ? 'shrink-0 whitespace-nowrap rounded-xl bg-primary px-5 py-2 text-center text-sm font-medium text-on-primary shadow-sm'
                                    : 'shrink-0 whitespace-nowrap rounded-xl bg-surface-container px-5 py-2 text-center text-sm font-medium text-on-surface transition hover:scale-105'
                            }
                        >
                            <h3>{item.levelTitle}</h3>
                            <span className="text-sm opacity-70">
                                {item.timeGroup}
                            </span>
                        </Link>
                    )
                })}
            </NavigationScroll>
        </div>
    )
}
