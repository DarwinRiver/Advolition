"use strict";
// Gameplay counts and feedback for Darwin River. The counting itself lives in
// https://darwinriver.github.io/feedback/dr-feedback.js (window.DR), which
// index.html loads; when it hasn't loaded (offline, or the page opened from a
// file), every call here does nothing. What is recorded, and how players turn
// it off, is explained at https://darwinriver.github.io/privacy.html.
//
// Robots are described without their names unless they are sample or tutorial
// robots, since players often name robots after themselves.
var PlayStats;
(function (PlayStats) {
    const KNOWN_ROBOTS = ['Gatherer', 'Prospector', 'Pirate', 'Bounty Hunter', 'Sentinel', 'Bulwark', 'Sprinter',
        'First Steps', 'Explorer', 'Collector', 'Patroller', 'Timekeeper', 'Survivor', 'Strategist', 'Starter'];
    function dr() { return window.DR; }
    function track(event, props = {}) {
        try {
            dr()?.track(event, props);
        }
        catch (e) { /* counting must never break the game */ }
    }
    PlayStats.track = track;
    // Offers the feedback panel at a natural pause; dr-feedback.js decides
    // whether to show it (rarely, and never after "Don't ask me again").
    function askFeedback(context, question) {
        try {
            dr()?.askFeedback({ context: context, question: question });
        }
        catch (e) { /* as above */ }
    }
    PlayStats.askFeedback = askFeedback;
    function describeRobots(robots) {
        const known = robots.filter(r => KNOWN_ROBOTS.includes(r.name)).map(r => r.name);
        return {
            robots: robots.length,
            python: robots.filter(r => SandboxedBot.isPython(r.code)).length,
            known: known.length,
            known_names: known,
            own: robots.length - known.length,
        };
    }
    PlayStats.describeRobots = describeRobots;
    // The language of one robot's code.
    function language(code) {
        return SandboxedBot.isPython(code) ? 'python' : 'javascript';
    }
    PlayStats.language = language;
})(PlayStats || (PlayStats = {}));
