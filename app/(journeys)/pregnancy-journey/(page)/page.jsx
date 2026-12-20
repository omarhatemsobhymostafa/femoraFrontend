import React from 'react'
import Navigation from '../components/navigationBar/NavigationBar'
import { Suspense } from 'react'
import Loading from '../components/loadingPage/Loading'
export default async function page() {

    return (
        <div>
            <Suspense fallback={<Loading/>}>
                <Navigation />
            </Suspense>
        </div>
    )
}
