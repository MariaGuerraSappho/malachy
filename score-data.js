export const DEFAULT_SCORE = {
    openingScript: `Hello Henry.
Welcome to Malachy.

I am Malachy, the saint who foresaw many things,
most of them incorrectly, but with enormous confidence:
the rise of the false pope,
the collapse of seventeen minor empires,
and the unfortunate popularity of the soprano recorder.

Nevertheless, here we are.

I will listen to you
and guide you
as we enter this small prophecy together.

This piece is a communion. It begins quietly, becomes chaotic,
and eventually a chant emerges. That is all you need to know.
Here are the words for your chant:
Prophecy loves company.

Choose your own melody and rhythm.
I will ask for it at some point.

All you need to do is improvise.
I will give you instructions along the way.
If I say nothing for a while,
just continue as you are.

Before anything begins,
we must be sure we can hear one another.
Please make a sound, any sound,
and if I hear you,
I will say something reassuring.

Once we have confirmed this,
you will tap Begin.
From then on, I will guide you.`,

    testFeedback: {
        success: [
            "Yes, I heard that. Slightly questionable choice, but accepted.",
            "Any sound but that one — but fine, I'll take it.",
            "Ah! You ARE alive.",
            "Good. I hear you.",
            "Excellent — the prophecy twitches."
        ],
        noSound5s: "Hmm… I am not yet convinced you are alive.",
        noSound10s: "Try again, Henry. A saint's ears are symbolic, but they do work.",
        noSound15s: "I suggest sound. Any sound. Even a disappointed sigh will do."
    },

    beginText: `Okay, Henry. Let us begin.`,

    sections: {
        1: {
            startTime: 0,
            endTime: 60,
            title: "Devout Counterpoint",
            description: "Quiet. Restrained. Held together.",
            instructions: {
                quiet_tonal: [
                    "Good. Keep it contained.",
                    "Stay inside the line.",
                    "Let it remain devotional."
                ],
                medium: [
                    "Softer.",
                    "Keep it gentle."
                ],
                loud: [
                    "Reduce. Not yet.",
                    "Dial it back."
                ],
                noisy: [
                    "Keep it clean."
                ],
                silence: [
                    "A small gesture is enough."
                ]
            }
        },
        2: {
            startTime: 60,
            endTime: 90,
            title: "A Small Melody Appears",
            description: "A small idea emerges briefly.",
            instructions: {
                tonal_melodic: [
                    "Yes — let a small idea appear.",
                    "Repeat that softly.",
                    "Bring that forward briefly."
                ],
                rhythmic: [
                    "Let the pattern settle."
                ],
                noisy: [
                    "Simplify."
                ],
                loud: [
                    "Keep it subtle."
                ],
                silence: [
                    "Offer a brief motif."
                ]
            }
        },
        3: {
            startTime: 90,
            endTime: 180,
            title: "Breakage",
            description: "The order begins to fracture.",
            instructions: {
                quiet_tonal: [
                    "Widen the tension.",
                    "Pull the phrases apart."
                ],
                dissonant: [
                    "Let it crack open.",
                    "Twist the harmony further."
                ],
                noisy: [
                    "Roughen it slowly."
                ],
                loud: [
                    "Build in waves, not bursts."
                ],
                silence: [
                    "Keep it moving."
                ]
            }
        },
        4: {
            startTime: 180,
            endTime: 270,
            title: "Chaos",
            description: "The structure collapses.",
            instructions: {
                loud: [
                    "Lean into the disorder.",
                    "Let it swirl.",
                    "Flood the texture."
                ],
                noisy: [
                    "Keep it agitated.",
                    "More friction."
                ],
                quiet_tonal: [
                    "More force."
                ],
                tonal_melodic: [
                    "Hold that flash for a breath."
                ],
                silence: [
                    "Throw something back into the room."
                ]
            }
        },
        5: {
            startTime: 270,
            endTime: 360,
            title: "Return of the Melody",
            description: "A single line rises from the noise.",
            chant_sequence: [
                "It is time. Offer the line.",
                "Prophecy loves company.",
                "Sing it.",
                "Again."
            ],
            instructions: {
                tonal_melodic: [
                    "Yes — something returns.",
                    "Lift that line above everything.",
                    "Let that thread lead."
                ],
                medium: [
                    "Give the melody weight."
                ],
                noisy: [
                    "Clear space around the line."
                ],
                quiet_tonal: [
                    "Bring it forward."
                ]
            }
        },
        6: {
            startTime: 360,
            endTime: 480,
            title: "Chant With the Room",
            description: "The room joins the prophecy.",
            instructions: {
                rhythmic: [
                    "Keep it steady."
                ],
                loud: [
                    "Hold this level.",
                    "Invite them."
                ],
                medium: [
                    "Let them take it."
                ],
                silence: [
                    "You may grow it again."
                ],
                quiet_tonal: [
                    "Guide them gently."
                ]
            }
        },
        7: {
            startTime: 480,
            endTime: 540,
            title: "Dissolution",
            description: "The prophecy fades.",
            instructions: {
                medium: [
                    "Quieter now."
                ],
                quiet_tonal: [
                    "Let it fall away."
                ],
                silence: [
                    "This can end whenever you’re ready."
                ]
            }
        }
    }
};