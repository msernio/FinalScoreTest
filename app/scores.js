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
            Froth: 'S13_Frothing.wav'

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

            // ═══════════════════════════════════════════════════════════════
            // NAMIKO — BREAKDOWN (6:00–9:00)
            // The start-up played backwards: the machine falls apart and
            // Ima's opening sounds come back in reverse order, ending on the
            // same switch that starts the piece.
            // Effects (see `effects` / `effectEvents` below) stay off until 6:00.
            // ═══════════════════════════════════════════════════════════════

            // AFTERSHOCK — the siren comes back alone and dies
            { at: '6:02', groups: 'D', play: 'Horn', loop: true, level: 0.6, ratio: 1.0, fade: 0.3 },
            { at: '6:04', spread: 0.97, glide: 40 },                      // the room sags lower in pitch
            { at: '6:30', groups: 'D', stop: 'Horn', fade: 12 },

            // steam leaking: the blender, muffled
            { at: '6:10', groups: 'C', play: 'Froth', loop: true, level: 0.35, fade: 8 },
            { at: '6:40', groups: 'C', stop: 'Froth', fade: 15 },

            // leftover grinding, sliding out of sync
            { at: '6:15', groups: 'B', play: 'grinder', loop: true, level: 0.3, ratio: 0.99, fade: 6 },
            { at: '6:20', groups: 'B', ratio: 0.97, glide: 25 },
            { at: '6:42', groups: 'B', stop: 'grinder', fade: 8 },

            // TRYING TO RESTART — switch, engine, cut out; shorter each time, round the room
            { at: '6:46',   groups: 'A', play: 'switch', loop: false, level: 0.8 },
            { at: '6:47',   groups: 'A', play: 'Increase', loop: false, level: 0.55, ratio: 1.0, fade: 0.05 },
            { at: '6:51',   groups: 'A', stop: 'Increase', fade: 0.4 },
            { at: '6:58',   groups: 'B', play: 'switch', loop: false, level: 0.8 },
            { at: '6:59',   groups: 'B', play: 'Increase', loop: false, level: 0.5, ratio: 1.0, fade: 0.05 },
            { at: '7:02',   groups: 'B', stop: 'Increase', fade: 0.4 },
            { at: '7:09',   groups: 'C', play: 'switch', loop: false, level: 0.8 },
            { at: '7:10',   groups: 'C', play: 'Increase', loop: false, level: 0.45, ratio: 1.0, fade: 0.05 },
            { at: '7:12',   groups: 'C', stop: 'Increase', fade: 0.3 },
            { at: '7:18',   groups: 'D', play: 'switch', loop: false, level: 0.8 },
            { at: '7:19',   groups: 'D', play: 'Increase', loop: false, level: 0.4, ratio: 1.0, fade: 0.05 },
            { at: '7:20',   groups: 'D', stop: 'Increase', fade: 0.3 },
            { at: '7:26',   groups: 'A', play: 'switch', loop: false, level: 0.8 },
            { at: '7:27',   groups: 'A', play: 'Increase', loop: false, level: 0.35, ratio: 1.0, fade: 0.05 },
            { at: '7:27.5', groups: 'A', stop: 'Increase', fade: 0.2 },  // a cough

            // switches flicked around the room, nothing happens
            { at: '7:34',   groups: 'A', play: 'switch', loop: false, level: 0.7 },
            { at: '7:34.5', groups: 'B', play: 'switch', loop: false, level: 0.7 },
            { at: '7:35',   groups: 'C', play: 'switch', loop: false, level: 0.7 },
            { at: '7:35.5', groups: 'D', play: 'switch', loop: false, level: 0.7 },

            // alarm beeps, smeared by echo, drooping
            { at: '6:50', groups: 'B', play: 'Beep', loop: true, level: 0.3, ratio: 1.02, fade: 3 },
            { at: '7:20', groups: 'B', ratio: 0.96, glide: 25 },
            { at: '7:40', groups: 'B', stop: 'Beep', fade: 10 },

            // REWIND — Ima's opening comes back in reverse: clock, bell, hum…
            { at: '7:46', groups: 'D', play: 'clock', loop: true, level: 0.35, ratio: 0.98, fade: 4 },
            { at: '7:52', groups: 'A', play: 'clock', loop: true, level: 0.3, ratio: 1.0, fade: 4 },
            { at: '7:58', groups: 'C', play: 'chime', loop: false, level: 0.5 },
            { at: '8:00', spread: 0.95, glide: 30 },                      // sinking further
            { at: '8:05', groups: 'B', play: 'hum', loop: true, level: 0.4, ratio: 0.99, fade: 10 },
            { at: '8:20', groups: 'A', stop: 'clock', fade: 10 },
            { at: '8:20', groups: 'D', stop: 'clock', fade: 15 },
            { at: '8:30', groups: 'B', stop: 'hum', fade: 15 },

            // OFF — …springs drop out one by one…
            { at: '8:28', groups: 'B', play: 'compartment', loop: false, level: 0.5 },
            { at: '8:33', groups: 'D', play: 'compartment', loop: false, level: 0.45 },
            { at: '8:37', groups: 'C', play: 'compartment', loop: false, level: 0.4 },
            { at: '8:40', groups: 'A', play: 'compartment', loop: false, level: 0.35 },

            // …and the switch that opened the piece turns it off. Dry, close.
            { at: '8:46', groups: 'A', play: 'switch', loop: false, level: 0.85 },
            { at: '8:47', groups: 'BCD', stop: 'all', fade: 5 },
            { at: '8:52', groups: 'A', stop: 'all', fade: 3 },

        ],

        // NAMIKO — effects for the breakdown. Every group gets the same chain,
        // fully off (filter wide open, echo and reverb at 0) so 0:00–6:00
        // sounds exactly as before. They only change from 6:00, in effectEvents.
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
            // aftershock: the siren echoes and gets muffled, the steam starts muffled
            { at: '6:01', groups: 'D', set: 'delay.feedback', to: 0.55 },
            { at: '6:01', groups: 'D', set: 'delay.mix', to: 0.35 },
            { at: '6:05', set: 'reverb.mix', to: 0.2, glide: 20 },
            { at: '6:06', groups: 'D', set: 'lowpass.frequency', to: 700, glide: 30 },
            { at: '6:08', groups: 'C', set: 'lowpass.frequency', to: 500, glide: 2 },

            // restarts: open C and D back up so the engines read
            { at: '7:04', groups: 'C', set: 'lowpass.frequency', to: 6000, glide: 3 },
            { at: '7:14', groups: 'D', set: 'lowpass.frequency', to: 5000, glide: 3 },
            { at: '6:48', groups: 'B', set: 'delay.feedback', to: 0.7 },
            { at: '6:48', groups: 'B', set: 'delay.mix', to: 0.45 },
            { at: '7:25', groups: 'B', set: 'lowpass.frequency', to: 1500, glide: 20 },

            // rewind: everything washes out and gets far away
            { at: '7:45', set: 'reverb.mix', to: 0.45, glide: 30 },
            { at: '7:45', set: 'lowpass.frequency', to: 2500, glide: 30 },
            { at: '7:45', groups: 'C', set: 'delay.feedback', to: 0.75 },
            { at: '7:45', groups: 'C', set: 'delay.mix', to: 0.4 },
            { at: '7:45', groups: 'AD', set: 'delay.feedback', to: 0.5 },
            { at: '7:45', groups: 'AD', set: 'delay.mix', to: 0.25 },

            // off: A goes completely dry for the last switch
            { at: '8:44', groups: 'A', set: 'lowpass.frequency', to: 20000 },
            { at: '8:44', groups: 'A', set: 'delay.mix', to: 0 },
            { at: '8:44', groups: 'A', set: 'reverb.mix', to: 0 },
        ],
        end: '9:00'

    }



];
