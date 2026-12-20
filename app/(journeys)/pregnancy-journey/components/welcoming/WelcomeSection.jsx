import React from 'react'

export default function WelcomeSection() {
    return (
        <div>
            <header className="max-w-3xl p-2 md:p-7">
                <p className="mb-2 text-sm font-medium text-primary">رحلة طفلك</p>
                <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
                    مراحل نمو الطفل
                </h1>
                <p className="mt-3 text-base leading-7 text-on-surface-variant">
                    تابعي تطور طفلك مرحلةً بمرحلة، من الأسابيع الأولى وحتى سنوات الطفولة.
                </p>
            </header>
        </div>
    )
}
