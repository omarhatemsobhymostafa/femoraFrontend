import React from 'react'
import Navigation from '../components/navigationBar/NavigationBar'
import { Suspense } from 'react'
export default async function page() {

    return (
        <div>
            <Suspense fallback="Loading...">
                <Navigation />
            </Suspense>
        </div>
    )
}
