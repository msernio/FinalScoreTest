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
            hum: 'ImaAudio/LowMachine-Hum.wav',
            chime: 'ImaAudio/Grandfather-Clock.wav',
            beans: 'ImaAudio/Coffee-BeanPour.wav',
            grinder: 'ImaAudio/CoffeeBean-Grinder.wav',
            clock: 'ImaAudio/Tick-Toc.wav',
            Increase: 'S10_Increase.wav',
            Mechanic: 'S06_MovingPart.wav',
            Horn: 'S07_Horn.wav',
            Grinder2: 'S05_Grinder.wav',
            Beep: 'S08_Beep2.wav',
            Increase2: 'S11_SlowIncrease.wav',
            Kettle: 'S12_Kettle.wav',
            Froth: 'S13_Frothing.wav',
            ghost: 'S14_GhostEngine.wav',
            glitch: 'S15_Glitch.wav',
            crash: 'S16_Crash.wav'

        },

        events: [

            // GROUP A — START-UP

            { at: '0:00', groups: 'A', play: 'switch', loop: false, level: 0.75 },
            { at: '0:04', groups: 'A', play: 'compartment', loop: false, level: 0.65 },
            { at: '0:10', groups: 'A', play: 'switch', loop: false, level: 0.65 },
            { at: '0:15', groups: 'A', play: 'compartment', loop: false, level: 0.55 },
            { at: '0:19', groups: 'A', play: 'compartment', loop: false, level: 0.55 },
            { at: '0:24', groups: 'A', play: 'compartment', loop: false, level: 0.45 },

            // GROUP B — MACHINE BODY

            { at: '0:04', groups: 'B', play: 'hum', fade: 15, level: 0.25, ratio: 1.0 },

            // GROUP C — PASSAGE OF TIME

            { at: '0:25', groups: 'C', play: 'chime', loop: false, level: 0.20 },
            { at: '0:52', groups: 'C', play: 'clock', loop: true, level: 0.07 },

            // GROUP D — FIRST COFFEE CYCLE

            { at: '1:00', groups: 'D', play: 'beans', loop: false, level: 0.70, ratio: 1.0 },
            { at: '1:10', groups: 'D', play: 'grinder', loop: false, level: 0.60, ratio: 1.0 },
            { at: '1:30', groups: 'D', play: 'grinder', loop: false, level: 0.55, ratio: 1.005 },

            // GROUP C — CLOCK RETURNS

            { at: '1:48', groups: 'C', play: 'chime', loop: false, level: 0.18 },

            // GROUP D — SECOND COFFEE CYCLE

            { at: '1:55', groups: 'D', play: 'beans', loop: false, level: 0.65, ratio: 1.005 },
            { at: '2:05', groups: 'D', play: 'grinder', loop: false, level: 0.65, ratio: 1.005 },

            // ENSEMBLE — SUBTLE MOVEMENT

            { at: '1:35', groups: 'B', ratio: 1.005, glide: 20, sound: 'hum' },
            { at: '1:40', spread: 1.004, glide: 30 },

            // GROUP C — FINAL CLOCK APPEARANCE

            { at: '2:25', groups: 'C', play: 'chime', loop: false, level: 0.18 },

            // GROUP D — THIRD COFFEE CYCLE

            { at: '2:35', groups: 'D', play: 'beans', loop: false, level: 0.60, ratio: 1.005 },
            { at: '2:45', groups: 'D', play: 'grinder', loop: false, level: 0.55, ratio: 1.005 },

            // END — HUM FADES OUT 

            { at: '2:50', groups: 'B', stop: 'hum', fade: 10 },
            { at: '2:45', groups: 'C', stop: 'clock', fade: 10 },



            // Middle Part - Mark

            { at: '3:00', groups: 'D', play: 'Increase', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:03', groups: 'A', play: 'grinder', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:04', groups: 'B', play: 'grinder', loop: true, level: 0.65, ratio: 1.005 },   
            { at: '3:05', groups: 'C', play: 'grinder', loop: true, level: 0.70, ratio: 1.005 },

            { at: '3:11', groups: 'B', stop: 'grinder', fade: 1,},
            { at: '3:11', groups: 'C', stop: 'grinder', fade: 1,},
            { at: '3:11', groups: 'A', stop: 'grinder', fade: 1,},
            { at: '3:16', groups: 'D', stop: 'Increase'},

            { at: '3:12', groups: 'A', play: 'Horn', level: 0.60, ratio: 1.005 },

            { at: '3:16', groups: 'D', play: 'hum', level: 0.60, ratio: 1.005 },

            { at: '3:13', groups: 'A', play: 'Mechanic', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:14', groups: 'B', play: 'Mechanic', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:15', groups: 'C', play: 'Mechanic', loop: true, level: 0.60, ratio: 1.005 },

            { at: '3:14', groups: 'D', play: 'clock', loop: true, level: 0.60, ratio: 1.050 },


            { at: '3:30', groups: 'A', play: 'beans', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:32', groups: 'B', play: 'beans', loop: true, level: 0.60, ratio: 1.005 },
            { at: '3:34', groups: 'C', play: 'beans', loop: true, level: 0.60, ratio: 1.005 },


            { at: '3:35', groups: 'B', play: 'Grinder2', loop: false, level: 0.70, ratio: 1.005 },
            { at: '3:45', groups: 'B', play: 'Grinder2', loop: false, level: 0.70, ratio: 1.005 },
            { at: '3:55', groups: 'B', play: 'Grinder2', loop: false, level: 0.70, ratio: 1.005 },
            { at: '4:05', groups: 'B', play: 'Grinder2', loop: false, level: 0.70, ratio: 1.005 },
            { at: '4:15', groups: 'B', play: 'Grinder2', loop: false, level: 0.70, ratio: 1.005 },


            { at: '3:40', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '3:43', groups: 'C', stop: 'chime', fade: 1,},
            { at: '3:50', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '3:53', groups: 'C', stop: 'chime', fade: 1,},
            { at: '4:00', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '4:03', groups: 'C', stop: 'chime', fade: 1,},
            { at: '4:15', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '4:18', groups: 'C', stop: 'chime', fade: 1,},
            { at: '4:30', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '4:33', groups: 'C', stop: 'chime', fade: 1,},
            { at: '4:50', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '4:53', groups: 'C', stop: 'chime', fade: 1,},
            { at: '5:45', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '5:48', groups: 'C', stop: 'chime', fade: 1,},
            { at: '5:48', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '5:51', groups: 'C', stop: 'chime', fade: 1,},
            { at: '5:52', groups: 'C', play: 'chime', loop: false, level: 0.80, fade: 1},
            { at: '5:55', groups: 'C', stop: 'chime', fade: 1,},

            { at: '4:10', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '4:15', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '4:20', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '4:30', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '4:40', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '4:50', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '5:00', groups: 'B', play: 'Beep', loop: false, level: 0.60, fade: 1},
            { at: '5:10', groups: 'B', play: 'Beep', loop: true, level: 0.60, fade: 1},

            { at: '4:40', groups: 'B', play: 'Froth', loop: true, level: 0.80, fade: 1},
            { at: '4:42', groups: 'C', play: 'Froth', loop: true, level: 0.80, fade: 1},
            { at: '4:44', groups: 'D', play: 'Froth', loop: true, level: 0.80, fade: 1},

            { at: '5:10', groups: 'A', play: 'Horn', loop: true, level: 0.80, ratio: 1.005 },

            
            { at: '5:30', groups: 'D', play: 'Kettle', loop: false, level: 1.1, fade: 5},
            { at: '5:35', groups: 'A', play: 'Increase2', loop: true, level: 1.3, ratio: 1.005},
            
            { at: '5:55', groups: 'all', stop: 'all', fade: 5 },            


            // Last Part - Namiko

            { at: '6:00', groups: 'A', play: 'glitch', loop: true, level: 0.55, ratio: 1.01, fade: 0.5 },
            { at: '6:00.5', groups: 'B', play: 'glitch', loop: true, level: 0.5, ratio: 1.01, fade: 0.5 },
            { at: '6:01', groups: 'C', play: 'glitch', loop: true, level: 0.5, ratio: 1.01, fade: 0.5 },
            { at: '6:01.5', groups: 'D', play: 'glitch', loop: true, level: 0.5, ratio: 1.01, fade: 0.5 },
            { at: '6:00', groups: 'B', play: 'Beep', loop: true, level: 0.45, ratio: 1.03, fade: 0.5 },
            { at: '6:00', groups: 'D', play: 'Horn', loop: true, level: 0.5, ratio: 1.0, fade: 0.5 },
            { at: '6:02', groups: 'C', play: 'Froth', loop: true, level: 0.45, fade: 1, ratio: 1.01 },
            { at: '6:03', groups: 'A', play: 'Increase2', loop: true, level: 0.6, ratio: 1.0, fade: 1 },
            { at: '6:05', groups: 'A', play: 'ghost', loop: true, level: 0.4, ratio: 1.0, fade: 6 },
            { at: '6:10', spread: 1.03, glide: 25 },
            { at: '6:15', groups: 'B', ratio: 1.06, glide: 20 },
            { at: '6:04', groups: 'C', play: 'beans', loop: false, level: 0.2, ratio: 1.25 },
            { at: '6:04.5', groups: 'C', stop: 'beans', fade: 0.15 },
            { at: '6:08', groups: 'A', play: 'compartment', loop: false, level: 0.25, ratio: 1.3 },
            { at: '6:12', groups: 'D', play: 'chime', loop: false, level: 0.18, ratio: 1.3 },
            { at: '6:12.6', groups: 'D', stop: 'chime', fade: 0.15 },
            { at: '6:16', groups: 'B', play: 'switch', loop: false, level: 0.3, ratio: 1.2 },
            { at: '6:19', groups: 'C', play: 'Horn', loop: false, level: 0.15, ratio: 1.25 },
            { at: '6:19.4', groups: 'C', stop: 'Horn', fade: 0.15 },
            { at: '6:23', groups: 'A', play: 'Beep', loop: false, level: 0.18, ratio: 1.2 },
            { at: '6:23.3', groups: 'A', stop: 'Beep', fade: 0.15 },
            { at: '6:26', groups: 'D', play: 'clock', loop: false, level: 0.25, ratio: 1.3 },
            { at: '6:27.2', groups: 'D', stop: 'clock', fade: 0.15 },
            { at: '6:30', groups: 'B', play: 'Mechanic', loop: false, level: 0.2, ratio: 1.2 },
            { at: '6:30.7', groups: 'B', stop: 'Mechanic', fade: 0.15 },
            { at: '6:33', groups: 'C', play: 'compartment', loop: false, level: 0.22, ratio: 1.25 },
            { at: '6:36', groups: 'A', play: 'beans', loop: false, level: 0.2, ratio: 1.3 },
            { at: '6:36.5', groups: 'A', stop: 'beans', fade: 0.15 },
            { at: '6:38', groups: 'D', play: 'Grinder2', loop: false, level: 0.2, ratio: 1.2 },
            { at: '6:38.6', groups: 'D', stop: 'Grinder2', fade: 0.15 },
            { at: '6:39.8', groups: 'all', stop: 'all', fade: 0.15 },
            { at: '6:40', groups: 'ABCD', play: 'crash', loop: false, level: 1.0, ratio: 1.0 },
            { at: '6:40', spread: 0.96, glide: 10 },
            { at: '6:50', groups: 'D', play: 'ghost', loop: true, level: 0.5, ratio: 0.99, fade: 8 },
            { at: '6:54', groups: 'B', play: 'ghost', loop: true, level: 0.35, ratio: 1.0, fade: 10 },
            { at: '6:52', groups: 'C', play: 'Froth', loop: true, level: 0.25, fade: 6, ratio: 1 },
            { at: '7:20', groups: 'C', stop: 'Froth', fade: 10 },
            { at: '7:00', groups: 'A', play: 'switch', loop: false, level: 0.8, ratio: 1 },
            { at: '7:01', groups: 'A', play: 'Increase', loop: false, level: 0.5, ratio: 1.0, fade: 0.05 },
            { at: '7:04', groups: 'A', stop: 'Increase', fade: 0.4 },
            { at: '7:12', groups: 'C', play: 'switch', loop: false, level: 0.8, ratio: 1 },
            { at: '7:13', groups: 'C', play: 'Increase', loop: false, level: 0.45, ratio: 1.0, fade: 0.05 },
            { at: '7:15', groups: 'C', stop: 'Increase', fade: 0.3 },
            { at: '7:22', groups: 'A', play: 'switch', loop: false, level: 0.8, ratio: 1 },
            { at: '7:23', groups: 'A', play: 'Increase', loop: false, level: 0.4, ratio: 1.0, fade: 0.05 },
            { at: '7:23.8', groups: 'A', stop: 'Increase', fade: 0.2 },
            { at: '7:07', groups: 'B', play: 'glitch', loop: false, level: 0.4, ratio: 1.0 },
            { at: '7:07.8', groups: 'B', stop: 'glitch', fade: 0.1 },
            { at: '7:18', groups: 'D', play: 'glitch', loop: false, level: 0.4, ratio: 1.0 },
            { at: '7:18.5', groups: 'D', stop: 'glitch', fade: 0.1 },
            { at: '7:28', groups: 'C', play: 'glitch', loop: false, level: 0.4, ratio: 1.0 },
            { at: '7:29.2', groups: 'C', stop: 'glitch', fade: 0.1 },
            { at: '7:36', groups: 'A', play: 'glitch', loop: false, level: 0.4, ratio: 1.0 },
            { at: '7:36.4', groups: 'A', stop: 'glitch', fade: 0.1 },
            { at: '7:05', groups: 'B', play: 'Beep', loop: true, level: 0.2, ratio: 0.97, fade: 2 },
            { at: '7:40', groups: 'B', stop: 'Beep', fade: 6 },
            { at: '7:31', groups: 'A', play: 'switch', loop: false, level: 0.7, ratio: 1 },
            { at: '7:31.4', groups: 'B', play: 'switch', loop: false, level: 0.7, ratio: 1 },
            { at: '7:31.8', groups: 'C', play: 'switch', loop: false, level: 0.7, ratio: 1 },
            { at: '7:32.2', groups: 'D', play: 'switch', loop: false, level: 0.7, ratio: 1 },
            { at: '7:46', groups: 'D', play: 'clock', loop: true, level: 0.35, ratio: 0.98, fade: 4 },
            { at: '7:52', groups: 'A', play: 'clock', loop: true, level: 0.3, ratio: 1.0, fade: 4 },
            { at: '7:58', groups: 'C', play: 'chime', loop: false, level: 0.5, ratio: 1 },
            { at: '8:00', spread: 0.94, glide: 30 },
            { at: '8:00', groups: 'B', stop: 'ghost', fade: 15 },
            { at: '8:05', groups: 'B', play: 'hum', loop: true, level: 0.4, ratio: 0.99, fade: 10 },
            { at: '8:15', groups: 'D', stop: 'ghost', fade: 15 },
            { at: '8:20', groups: 'A', stop: 'clock', fade: 10 },
            { at: '8:20', groups: 'D', stop: 'clock', fade: 15 },
            { at: '8:30', groups: 'B', stop: 'hum', fade: 15 },
            { at: '8:28', groups: 'B', play: 'compartment', loop: false, level: 0.5, ratio: 0.99 },
            { at: '8:33', groups: 'D', play: 'compartment', loop: false, level: 0.45, ratio: 0.98 },
            { at: '8:37', groups: 'C', play: 'compartment', loop: false, level: 0.4, ratio: 1 },
            { at: '8:40', groups: 'A', play: 'compartment', loop: false, level: 0.35, ratio: 1 },
            { at: '8:43', groups: 'C', play: 'glitch', loop: false, level: 0.3, ratio: 1.0 },
            { at: '8:43.3', groups: 'C', stop: 'glitch', fade: 0.1 },
            { at: '8:46', groups: 'A', play: 'switch', loop: false, level: 0.85, ratio: 1 },
            { at: '8:47', groups: 'BCD', stop: 'all', fade: 5 },
            { at: '8:52', groups: 'A', stop: 'all', fade: 3 },

        ],

        effects: {
            A: [{ type: 'lowpass', frequency: 20000, q: 0.7 },
                { type: 'delay', time: 0.31, feedback: 0, mix: 0 },
                { type: 'reverb', decay: 5, mix: 0 }],
            B: [{ type: 'lowpass', frequency: 20000, q: 0.7 },
                { type: 'delay', time: 0.47, feedback: 0, mix: 0 },
                { type: 'reverb', decay: 5, mix: 0 }],
            C: [{ type: 'lowpass', frequency: 20000, q: 0.7 },
                { type: 'delay', time: 0.23, feedback: 0, mix: 0 },
                { type: 'reverb', decay: 5, mix: 0 }],
            D: [{ type: 'lowpass', frequency: 20000, q: 0.7 },
                { type: 'delay', time: 0.61, feedback: 0, mix: 0 },
                { type: 'reverb', decay: 5, mix: 0 }],
        },

        effectEvents: [
            { at: '6:00', groups: 'B', set: 'delay.feedback', to: 0.6 },
            { at: '6:00', groups: 'B', set: 'delay.mix', to: 0.35 },
            { at: '6:00', groups: 'D', set: 'delay.feedback', to: 0.5 },
            { at: '6:00', groups: 'D', set: 'delay.mix', to: 0.25 },
            { at: '6:20', groups: 'AC', set: 'delay.feedback', to: 0.5 },
            { at: '6:20', groups: 'AC', set: 'delay.mix', to: 0.3, glide: 15 },
            { at: '6:40', set: 'reverb.mix', to: 0.35 },
            { at: '6:50', groups: 'C', set: 'lowpass.frequency', to: 600, glide: 2 },
            { at: '6:50', groups: 'D', set: 'lowpass.frequency', to: 1800, glide: 20 },
            { at: '7:05', groups: 'B', set: 'lowpass.frequency', to: 2000, glide: 30 },
            { at: '7:10', groups: 'C', set: 'lowpass.frequency', to: 6000, glide: 2 },
            { at: '7:45', set: 'reverb.mix', to: 0.45, glide: 30 },
            { at: '7:45', set: 'lowpass.frequency', to: 2500, glide: 30 },
            { at: '7:45', groups: 'C', set: 'delay.feedback', to: 0.75 },
            { at: '7:45', groups: 'C', set: 'delay.mix', to: 0.4 },
            { at: '8:44', groups: 'A', set: 'lowpass.frequency', to: 20000 },
            { at: '8:44', groups: 'A', set: 'delay.mix', to: 0 },
            { at: '8:44', groups: 'A', set: 'reverb.mix', to: 0 },
        ],
        end: '9:00'

    }



];
