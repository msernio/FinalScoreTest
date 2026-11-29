// ═══════════════════════════════════════════════════════════════════════════════
// SCORE FORMAT — the fields of a score.json (here as a reference).
//
// `groups` is how many groups the piece needs (3 → A, B, C). Phones are dealt
// into them in join order (A, B, C, A, B, C…), and re-dealt whenever the
// conductor picks another score.
//
// Two kinds of drift:
//   ratio   inside a group — phone k plays (k − 1)·(ratio − 1) faster than
//           the first phone of its group, so the group spreads into a cloud
//   spread  across groups — group B plays (spread − 1) faster than A, C twice
//           that, and so on, so the groups drift against each other
// Both add up: phone k of group j plays at
//   1 + (k − 1)·(ratio − 1) + (j − 1)·(spread − 1)
//
// Event fields
//   at      when: "m:ss" or seconds from the start
//   groups  which groups: "ABC", ["A","D"], or "all" (default: all)
//   play    start a sound in those groups ('demo/door', 'P01/03'; see SOUNDS below)
//     ratio   drift inside the group (default: the group's last ratio, or 1)
//     fade    fade-in, seconds
//     level   0–1 (default 1)
//     loop    false = play the file once (default: loop); playing it
//             again in the same group restarts it
//     fadeOut (one-shots) fade out over the last seconds of the file
//   stop    fade out a sound, or "all"
//     fade    fade-out, seconds
//   ratio   change drift inside the groups
//     glide   seconds to move to the new value (default: instant)
//     sound   only this sound (default: all playing in the group)
//   spread  change drift across groups (the whole piece; `groups` is ignored)
//     glide   seconds to move to the new value
//   level   change loudness; with fade (and optionally sound)
//
// All fades (fade-in, fade-out, level changes) follow an S-curve: slow at
// both ends, so they start and land without a bump.
//
// `effects` (optional) gives each group a chain of effects that all its
// sounds go through, in order: { A: [ … ], BC: [ … ], all: [ … ] }
//   lowpass, highpass, bandpass   frequency (Hz), q; or frequency: { lfo:
//                                 { rate, min, max } } to sweep the cutoff
//                                 (its setting is then 'id.frequency.rate')
//   reverb   mix (0–1); decay, preDelay (s, set once)
//   delay    time (s), feedback (0–0.95), mix (0–1)
// A setting is named 'id.setting'; the id is the type unless the effect has
// an `id` (needed for two of the same type in one group).
//
// `effectEvents` (optional) change effect settings during the piece. They
// have their own list, apart from `events`, so the sound events stay readable:
//   at      when, as above
//   groups  which groups, as above
//   set     the setting: 'lowpass.frequency'
//   to      the new value
//   glide   seconds to move to the new value (default: instant)
// See the README.
//
// `end` (optional) is when the conductor shows the piece as finished.
// `credit` (optional) is shown on the conductor and on every phone while the
// score is selected (PTC scores use `credit: PTC_CREDIT`).
// ═══════════════════════════════════════════════════════════════════════════════

// No built-in scores: every piece, the examples included, is a folder in
// ../groups/ (score.json + audio/), listed in ../groups/index.json. The
// examples are in ../groups/00-examples/.
const SOUND_DIR = '../groups/00-examples/ForeignDevice/audio/';
// const LOOP_SOUNDS = [
//     'demo/1', 'demo/2', 'demo/3', 'demo/4', 'demo/5',
//     'demo/karateka', 'demo/door', 'demo/wall-thump', 'demo/cowbell-minipops', 0
// ];
const SCORES = [

    {
        title: 'Coffee Machine Life',
        group: 'Foreign Device',
        theme: "A device that doesn't exist",
        members: ['Mark', 'Ima', 'Namiko'],

        groups: 4,

        sounds: {
            switch: 'ImaAudio/Coffee-Switch.wav',
            compartment: 'S02_Spring.wav',
            hum: 'ImaAudio/CoffeeMachine-Hum.wav',
            chime: 'ImaAudio/Grandfather-Clock.wav',
            beans: 'ImaAudio/Coffee-BeanPour.wav',
            grinder: 'ImaAudio/CoffeeBean-Grinder.wav',
            brew: 'ImaAudio/CoffeeMachine-Process.wav',
            clock: 'ImaAudio/Tick-Toc.wav'
        },

        //     events: [

        //         // { at: '0:00', groups: "A", play: "switch", loop: false },

        //         { at: '0:00', groups: "A", play: "switch", loop: true },

        //         { at: '0:10', groups: "A", stop: "switch", fade: 0.2 },

        //         { at: "0:03", groups: "A", play: "compartment", loop: false },
        //         { at: "0:06", groups: "A", play: "compartment", loop: false },
        //         { at: "0:09", groups: "A", play: "compartment", loop: false },

        //         // { at: "0:03", every: 3, count: 3, groups: "A", play: "compartment", loop: false },

        //         // { at: "0:05", groups: "A", play: "compartment", loop: false },

        //         { at: "0:15", groups: "B", play: "hum", fade: 5, level: 0.6 },

        //         { at: '0:25', groups: 'C', play: 'chime', loop: false },

        //         {
        //             at: '0:50', groups: 'D', play: 'beans', loop: false
        //         },

        //         { at: '1:00', groups: 'D', play: 'grinder', loop: false },

        //         { at: '1:15', groups: 'D', play: 'brew', loop: false },

        //         { at: '1:20', groups: 'C', play: 'clock', level: 0.3 }

        //     ],
        //     end: '3:00'
        // }




        events: [

            // A — START-UP
            // The machine is switched on for the first time.

            {
                at: '0:00', groups: 'A', play: 'switch',
                loop: false, level: 0.75
            },

            {
                at: '0:05', groups: 'A', play: 'compartment',
                loop: false, level: 0.65
            },

            {
                at: '0:12', groups: 'A', play: 'compartment',
                loop: false, level: 0.45
            },


            // B — MACHINE BODY
            // A quiet mechanical heartbeat develops.

            {
                at: '0:04', groups: 'B', play: 'hum',
                fade: 15, level: 0.25, ratio: 1.0
            },


            // C — PASSAGE OF TIME
            // The grandfather clock introduces time.

            {
                at: '0:25', groups: 'C', play: 'chime',
                loop: false, level: 0.20
            },

            {
                at: '0:52', groups: 'C', play: 'clock',
                loop: true, level: 0.12
            },


            // D — FIRST COFFEE PREPARATION
            // The machine discovers its purpose.

            {
                at: '1:10', groups: 'D', play: 'beans',
                loop: false, level: 0.70, ratio: 1.0
            },

            {
                at: '1:20', groups: 'D', play: 'grinder',
                loop: false, level: 0.60, ratio: 1.0
            },


            // C — THE CLOCK RETURNS
            // An irregular reminder of passing time.

            {
                at: '1:48', groups: 'C', play: 'chime',
                loop: false, level: 0.18
            },


            // D — SECOND COFFEE PREPARATION
            // The machine begins developing a routine.

            {
                at: '1:55', groups: 'D', play: 'beans',
                loop: false, level: 0.65, ratio: 1.005
            },

            {
                at: '2:05', groups: 'D', play: 'grinder',
                loop: false, level: 0.60, ratio: 1.005
            },


            // MOVEMENT — THE ENSEMBLE BEGINS TO DRIFT

            {
                at: '1:35', groups: 'B', ratio: 1.005,
                glide: 20, sound: 'hum'
            },

            { at: '1:40', spread: 1.004, glide: 30 },


            // C — ANOTHER CLOCK APPEARANCE

            {
                at: '2:25', groups: 'C', play: 'chime',
                loop: false, level: 0.18
            },


            // D — FINAL COFFEE PREPARATION OF THIS SECTION

            {
                at: '2:35', groups: 'D', play: 'beans',
                loop: false, level: 0.65, ratio: 1.005
            },

            {
                at: '2:45', groups: 'D', play: 'grinder',
                loop: false, level: 0.55, ratio: 1.005
            },


            // TRANSITION — LEAVING THE MACHINE ALIVE

            {
                at: '2:55', groups: 'C', stop: 'clock',
                fade: 5
            },

            {
                at: '2:50', groups: 'B', stop: 'hum',
                fade: 10
            },

        ],

        end: '3:00'
    }






];
