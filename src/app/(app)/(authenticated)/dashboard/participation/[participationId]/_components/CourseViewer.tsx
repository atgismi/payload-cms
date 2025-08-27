"use client";

import { Course, Participation } from "@/payload-types";
import { useState } from "react";
import Curriculum from "./Curriculum";
import CourseModule from "./CourseModule";

export default function CourseViewer({participation: initialParticipation}: {participation: Participation}) {
    const [participation, setParticipation] = useState(initialParticipation);

    const course: Course = participation.course as Course;

    const [currentProgress, setCurrentProgress] = useState(Math.min(
            participation.progress ?? 0,
            (course.curriculum?.length ?? 1) - 1));

    async function handleComplete(nextIndex: number, updatedParticipation: Participation) {
        setCurrentProgress(nextIndex);
        setParticipation(updatedParticipation);

        if (nextIndex >= (course.curriculum?.length ?? 0)) {
            console.log("Course selesai!");
        }
    }

    return (
        <div className="w-full flex flex-col gap-6">
            <CourseModule onCompleted={(nextIndex, updatedParticipation) => handleComplete(nextIndex, updatedParticipation)}
                module={course.curriculum?.[currentProgress]}
                participation={participation}
            />
            <Curriculum course={course} currentProgress={currentProgress} />
        </div>
    )
}