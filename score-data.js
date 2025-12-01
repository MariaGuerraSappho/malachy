export const DEFAULT_SCORE = {
    openingScript: `Hello Henry.
Welcome to Malachy.

I am Malachy, the saint who foresaw many things
most of them incorrectly, but with enormous confidence
the rise of the false pope,
the collapse of seventeen minor empires,
and the unfortunate popularity of the soprano recorder.

Nevertheless, here we are.

I will listen to you
and guide you
as we enter this small prophecy together.

 This piece is a communion, which starts out, gets chaos, and then a chant emerges. Thats it really. Here are the words for your chant. :
Prophecy loves company.

Choose your own melody and rhythm.
 I will ask for it at some point.

Before anything begins,
we must be sure we can hear one another.
You will make a sound, any sound
and if I hear you,
I will say something reassuring.

Once we have confirmed this,
you will tap Begin`,

    testFeedback: {
        "success": [
            "Yes, I heard that. Slightly questionable choice, but accepted.",
            "Any sound but that one — but fine, I'll take it.",
            "Ah! You ARE alive.",
            "God. I hear you.",
            "Excellent — the prophecy is with you."
        ],
        "noSound5s": "Hmm… I am not yet convinced you are alive.",
        "noSound10s": "Try again, Henry. A saint's ears are symbolic, but they do work.",
        "noSound15s": "I suggest sound. Any sound. Even a disappointing one will do."
    },

    beginText: "Okay, Henry. Let us begin. We are starting out traditional, because why not",

    sections: {
        "1": {
            "startTime": 0,
            "endTime": 60,
            "title": "Devout Counterpoint",
            "description": "Quiet. Restrained. Held together.",
            "instructions": {
                "quiet_tonal": [
                    "Good. Keep it contained.",
                    "how did we end up here.",
                    "Let it remain devotional."
                ],
                "medium": [
                    "Softer.",
                    "Keep it gentle."
                ],
                "loud": [
                    "Reduce. Not yet.",
                    "not so much! Cuidado te."
                ],
                "noisy": [
                    "Keep it clean. Noise later"
                ],
                "silence": [
                    "A small gesture is enough."
                ]
            }
        },
        "2": {
            "startTime": 60,
            "endTime": 90,
            "title": "A Small Melody Appears, think of your chant for later",
            "description": "A small idea emerges briefly. Repeat it",
            "instructions": {
                "tonal_melodic": [
                    "Yes — let a small idea appear.",
                    "Repeat that softly.",
                    "Bring it out just briefly."
                ],
                "rhythmic": [
                    "Let this pattern settle."
                ],
                "noisy": [
                    "Simplify."
                ],
                "loud": [
                    "Keep it subtle."
                ],
                "silence": [
                    "Offer a brief motif."
                ]
            }
        },
        "3": {
            "startTime": 90,
            "endTime": 180,
            "title": "Descent",
            "description": "Things are falling apart.",
            "instructions": {
                "quiet_tonal": [
                    "More charachter. As Anto would say",
                    "clusters could be good."
                ],
                "dissonant": [
                    " more clusters could be good.",
                    " things are really falling apart."
                ],
                "noisy": [
                    "build slowly, popes were not made in a day."
                ],
                "loud": [
                    "pull back! or do that again!"
                ],
                "silence": [
                    "Keep it moving."
                ]
            }
        },
        "4": {
            "startTime": 180,
            "endTime": 270,
            "title": "Chaos",
            "description": "collapse.",
            "instructions": {
                "loud": [
                    "all manic.",
                    "i should not even hear notes now.",
                    "there are arm clusters you know."
                ],
                "noisy": [
                    "the more agitated the better i always say.",
                    "I think you can add even more friction."
                ],
                "quiet_tonal": [
                    "you need way more. This is the big section"
                ],
                "tonal_melodic": [
                    "ooh small harmony, keep that a secret."
                ],
                "silence": [
                    "more!!! HENRY!!!!!!!."
                ]
            }
        },
        "5": {
            "startTime": 270,
            "endTime": 360,
            "title": "Melody comes back, but be patient",
            "description": "now we bring back something we can hum.",
            "chant_sequence": [
                "Slowly bring back in parts of the melody. Chaos still around it",
                "Not all at once. Its mixed in. hardly there",
                "Prophecy loves company.",
                "hum it a bit.",
                "Once it has emerged keep repeating"
            ],
            "instructions": {
                "tonal_melodic": [
                    "Yes exactly, nice to be back here.",
                    "how nice, bring it out of the chaos.",
                    "nice to let something slowly emerge."
                ],
                "medium": [
                    "Give the melody weight, let the chaos fall away...slowly!"
                ],
                "noisy": [
                    "Clear space for the melody."
                ],
                "quiet_tonal": [
                    "more melody! but let the chaos continue."
                ]
            }
        },
        "6": {
            "startTime": 360,
            "endTime": 480,
            "title": "Chant With the Room",
            "description": "The room joins the prophecy.",
            "instructions": {
                "rhythmic": [
                    "Keep it steady. Sing it!"
                ],
                "loud": [
                    "Hold this level.",
                    "Invite them."
                ],
                "medium": [
                    "Let them take it."
                ],
                "silence": [
                    "keep going! Its supoposed to be monotenous, its life."
                ],
                "quiet_tonal": [
                    "some more, give them confidence."
                ]
            }
        },
        "7": {
            "startTime": 480,
            "endTime": 540,
            "title": "Dissolution",
            "description": "The prophecy fades. Repeating and slowly fading away",
            "instructions": {
                "medium": [
                    "Quieter now. still singing! Repeating. I want this stuck in my head"
                ],
                "quiet_tonal": [
                    "Let it fall away. still singing! Keep repeating. We will never get it out of our heads"
                ],
                "silence": [
                    "This can end whenever you’re ready."
                ]
            }
        }
    }
};