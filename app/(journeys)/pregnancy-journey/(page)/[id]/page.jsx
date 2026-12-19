import React from 'react'
export const instant = false;
import Navigation from './../../components/navigationBar/NavigationBar'
export default async function page({ params }) {
    const { id } = await params;

    const rawData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/weeks/${id}`,
        { cache: "no-store" }
    );

    const data = await rawData.json();


    return (
        <div>{
            <div className="flex flex-col gap-4 p-4">
                <div>
                    <Navigation />
                </div>
                {data.weekNumber ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>

                        <div>الاسبوع {data.weekNumber}</div>
                    </div>
                    : null}
                {data.babySize ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <h2>حجم الجنين</h2>
                        <div>{data.babySize}</div>
                    </div>
                    : null}
                {data.WhappenInBody ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <h2>جسمي في هذا الاسبوع</h2>
                        <div>{data.WhappenInBody}</div>
                    </div>
                    : null}
                {data.sympotyms ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <h2>الاعراض</h2>
                        <div>{data.sympotyms}</div>
                    </div>
                    : null}
                {data.babyLooks ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <h2>شكل الجنين</h2>
                        <div>{data.babyLooks}</div>
                    </div>
                    : null}
                {data.option1 ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <div>{data.option1}</div>
                    </div>
                    : null}
                {data.option2 ?
                    <div className='bg-zinc-800 rounded-2xl p-4'>
                        <div>{data.option2}</div>
                    </div>
                    : null}
            </div>
        }</div>
    )
}
