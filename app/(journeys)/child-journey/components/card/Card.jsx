import React from 'react'

export default function Card(props) {
    return (
        <div>
            <div className='h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8'>
              <div className=' flex items-center justify-between gap-4'>
                  {props.title ?
                    <div className='mt-1 text-2xl font-bold text-on-surface mb-6'>
                        <h2>{props.title}</h2>
                    </div>
                    : null}
                {props.icon ?
                    <div className='flex size-14 mb-6 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container'>
                        <h2>{props.icon}</h2>
                    </div>
                    : null}
              </div>
                <div>{props.content? 
                <div className='whitespace-pre-line leading-7 text-on-surface-variant'>
                    {props.content}
                </div>
                : null}</div>
            </div>
        </div>
    )
}
