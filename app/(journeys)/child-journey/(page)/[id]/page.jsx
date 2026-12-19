export const instant = false;
import { Suspense } from 'react';
import Card from '../../components/card/Card';
import Navigation from './../../components/navigationBar/NavigationBar'
import Loading from '../../components/loadingPage/Loading';
import {
    Baby, PartyPopper, PersonHeight, StairsArrowUpRight, Eye, Sprout, Bed, MessageCircleMore
    , ClipboardCheck, BookHeart, UserRoundStethoscope, CircleQuestionMark
} from "lucide-react";
import WelcomeSection from '../../components/welcoming/WelcomeSection';
export default async function Page({ params }) {
    const { id } = await params;

    const rawData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/growth/${id}`,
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
                {data.levelTitle ?
                    <Card icon={<Baby />} title={data.levelTitle} content={null} />
                    : null}
                {data.intro ?
                    <Card icon={null} title={null} content={data.intro} />
                    : null}
                {data.physicalUpgrade ?
                    <Card icon={<PersonHeight />} title={'التطور الجسدي'} content={data.physicalUpgrade} />
                    : null}
                {data.sensoryUpgrade ?
                    <Card icon={<Eye />} title={'التطور الحسي'} content={data.sensoryUpgrade} />
                    : null}
                {data.socialUpgrade ?
                    <Card icon={<MessageCircleMore />} title={'التطور الاجتماعي'} content={data.socialUpgrade} />

                    : null}
                {data.growth ?
                    <Card icon={<StairsArrowUpRight />} title={'النمو'} content={data.growth} />

                    : null}
                {data.breastfeeding ?
                    <Card icon={<Sprout />} title={'الرضاعة والتعذية'} content={data.breastfeeding} />

                    : null}
                {data.sleeping ?
                    <Card icon={<Bed />} title={'النوم'} content={data.sleeping} />

                    : null}
                {data.recommendedActivities ?
                    <Card icon={<ClipboardCheck />} title={'انشطة مقترحة'} content={data.recommendedActivities} />

                    : null}
                {data.health ?
                    <Card icon={<BookHeart />} title={'الصحة'} content={data.health} />

                    : null}
                {data.care ?
                    <Card icon={<UserRoundStethoscope />} title={'العناية'} content={data.care} />

                    : null}
                {data.faqs ?
                    <Card icon={<CircleQuestionMark />} title={'اسئلة شائعة'} content={data.faqs} />
                    : null}
                {data.finalMessage ?
                    <Card icon={null} title={null} content={data.finalMessage} />

                    : null}
            </Suspense>

        </div>
    );
}