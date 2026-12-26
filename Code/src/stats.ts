// Gameplay counts and feedback for Darwin River. The counting itself lives in
// https://darwinriver.github.io/feedback/dr-feedback.js (window.DR), which
// index.html loads; when it hasn't loaded (offline, or the page opened from a
// file), every call here does nothing. What is recorded, and how players turn
// it off, is explained at https://darwinriver.github.io/privacy.html.
//
// Robots are described without their names unless they are sample or tutorial
// robots, since players often name robots after themselves.
namespace PlayStats {
    type Value = number | string | boolean | (number | string)[];
    export type Props = { [key: string]: Value };

    const KNOWN_ROBOTS = ['Gatherer', 'Prospector', 'Pirate', 'Bounty Hunter', 'Sentinel', 'Bulwark', 'Sprinter',
        'First Steps', 'Explorer', 'Collector', 'Patroller', 'Timekeeper', 'Survivor', 'Strategist', 'Starter'];

    function dr(): any { return (window as any).DR; }

    export function track(event: string, props: Props = {}) {
        try { dr()?.track(event, props); } catch (e) { /* counting must never break the game */ }
    }

    // Offers the feedback panel at a natural pause; dr-feedback.js decides
    // whether to show it (rarely, and never after "Don't ask me again").
    export function askFeedback(context: string, question: string) {
        try { dr()?.askFeedback({ context: context, question: question }); } catch (e) { /* as above */ }
    }

    export function describeRobots(robots: { name: string, code: string }[]): Props {
        const known = robots.filter(r => KNOWN_ROBOTS.includes(r.name)).map(r => r.name);
        return {
            robots: robots.length,
            python: robots.filter(r => SandboxedBot.isPython(r.code)).length,
            known: known.length,
            known_names: known,
            own: robots.length - known.length,
        };
    }

    // The language of one robot's code.
    export function language(code: string): string {
        return SandboxedBot.isPython(code) ? 'python' : 'javascript';
    }
}
