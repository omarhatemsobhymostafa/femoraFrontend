import React from 'react'
import Navigation from './../components/navigationBar/NavigationBar'
import { Suspense } from 'react'
import Loading from '../components/loadingPage/Loading'
import WelcomeSection from '../components/welcoming/WelcomeSection'
export default function page() {
    return (
        <div className='p-2 md:p-4'>
            <Suspense fallback={<Loading/>}>
                <WelcomeSection/>
                <Navigation />
            </Suspense>
        </div>
    )
}
