export const instant = false;
import { Suspense } from 'react';
import Card from '../../components/card/Card';
import Navigation from './../../components/navigationBar/NavigationBar'
import Loading from '../../components/loadingPage/Loading';
import {
    Baby, FaceSlightlyFrowning, Person, StairsArrowUpRight, ScanFace, Sprout, Bed, MessageCircleMore
    , ClipboardCheck, BookHeart, UserRoundStethoscope, CircleQuestionMark
} from "lucide-react";
import WelcomeSection from '../../components/welcoming/WelcomeSection';
export default async function Page({ params }) {
    const { id } = await params;

    const rawData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/weeks/${id}`,
        { cache: "no-store" }
    );

    const data = await rawData.json();

    return (
        <div className="flex flex-col gap-4 p-2 md:p-7 md:w-1/2  m-auto  mb-22">
            <WelcomeSection />

            <Suspense fallback={<Loading />}>
                <div>
                    <Navigation currentStageId={id} />
                </div>
                {data.babySize ?
                    <Card icon={<Baby/>} title={'حجم الطفل'} content={data.babySize} />
                    : null}
                {data.WhappenInBody ?
                    <Card icon={<Person />} title={'جسمي الان'} content={data.WhappenInBody} />
                    : null}
                {data.sympotyms ?
                    <Card icon={<FaceSlightlyFrowning />} title={'الأعراض'} content={data.sympotyms} />
                    : null}
                {data.babyLooks ?
                    <Card icon={<ScanFace />} title={'شكل الجنين'} content={data.babyLooks} />

                    : null}
                {data.option1 ?
                    <Card icon={null} title={null} content={data.option1} />

                    : null}
                {data.option2 ?
                    <Card icon={null} title={null} content={data.option2} />

                    : null}
            </Suspense>

        </div>
    );
}