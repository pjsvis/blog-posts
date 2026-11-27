# Enterprise AI Bullshit Presentation

Watching a Devoxx talk titled *"Harness Engineering: Building the System Around Your AI Coding Agent"* ([00:00:32](http://www.youtube.com/watch?v=6N6qFqn1_Uo)) feels like watching the enterprise immune system try to digest a completely foreign body by wrapping it in five layers of bureaucratic bubble wrap and calling it architectural discipline.

## 1. The Classic Java Brain Reflex

The speaker opens by contrasting wild, cowboy "vibe coding" with the comforting, paternal warmth of the Java compiler ([00:02:49](http://www.youtube.com/watch?v=6N6qFqn1_Uo)). The whole premise defaults to: *“AI generates chaotic code, so what if we solve it using Enterprise JavaBeans-era thinking?”*

Suddenly we’re talking about:

* Behavior-Driven Development (BDD / Cucumber-style "Given/When/Then") ([00:22:22](http://www.youtube.com/watch?v=6N6qFqn1_Uo))
* Hexagonal / Clean Architecture boundaries tested via ArchUnit rules ([00:32:32](http://www.youtube.com/watch?v=6N6qFqn1_Uo), [00:33:25](http://www.youtube.com/watch?v=6N6qFqn1_Uo))
* Strict stage gates where linting, compilation, and domain boundaries run in a rigid pipeline before anything else ([00:26:00](http://www.youtube.com/watch?v=6N6qFqn1_Uo))

It is the quintessential enterprise instinct: take a fast, probabilistic reasoning engine and immediately try to force-feed it 2005-era enterprise design patterns.

## 2. Solving Corporate Politics, Not Real Engineering

The presentation leans hard on corporate validation rituals:

* Quoting self-reported PR vanity metrics from Uber and Google ([00:05:35](http://www.youtube.com/watch?v=6N6qFqn1_Uo)).
* Citing Gartner forecasts about "governance vacuums" by 2027 ([00:06:35](http://www.youtube.com/watch?v=6N6qFqn1_Uo)).
* Dropping the mandatory nod to EU AI Act compliance ([00:04:59](http://www.youtube.com/watch?v=6N6qFqn1_Uo)).

The actual failure modes of working with autonomous agents—context window dilution, semantic drift, and verification loops—are real problems. But instead of solving them horizontally at the operational level, the enterprise solution is to construct an elaborate "governance harness" that exists primarily to produce an audit trail and reassure a middle manager who has never used a CLI.

## 3. The Grand Toy Demo

To prove that AI writes bad code without this harness, the case study uses an old Claude Haiku model generating a trivial library bookshelf app that forgets to check if a book is already checked out ([00:19:51](http://www.youtube.com/watch?v=6N6qFqn1_Uo)).

The proposed fix isn't tighter context feeds or operational heuristics—it's a multi-tiered corporate gauntlet with "sensor banks," repair budgets, and architectural compliance gates.

The end result is peak enterprise theater: wrapping a prompt in 500 lines of boilerplate scaffolding just to recreate the feeling of a rigid corporate CI pipeline.