
import React from 'react'
import Link from 'next/link'

export default async function NavigationBar() {
  const rawData = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/weeks`
  )
  const data = await rawData.json()

  return (
    <div className="">
      <div className="flex w-full items-center justify-start gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-600">
        {data.map((item) => (
          <Link
            href={`/pregnancy-journey/${item.weekNumber}`}
            key={item.weekNumber}
            className="shrink-0 text-nowrap text-center bg-zinc-800 p-4 rounded-2xl mb-3"
          >
            <h3>الأسبوع {item.weekNumber}</h3>
            <span className="text-sm text-gray-300">
              الشهر {item.month}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
