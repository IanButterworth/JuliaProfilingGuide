# Profiling Julia

Julia has a good profiler built in, and there are about 60 other tools and tricks for questions it can't answer.
This guide shows what each one is for, how to start using it in a minute, and what you give up by choosing it.

{{showcase}}

## Find a tool

Answer a question or two here, or browse the [tool library](library.md).

```@raw html
<div id="tool-picker" class="picker"><p>The picker needs JavaScript. The same information is in <a href="library/">the tool library</a>.</p></div>
```

## Start here

Most performance problems in Julia code need only these three steps.

**1. Measure.** Run it twice. The first run includes compilation.

```julia-repl
julia> @time pipeline(200_000);
  0.023115 seconds (1.60 M allocations: 189.227 MiB, 17.87% gc time)
```

**2. Profile.** In VS Code, `@profview` is already there. Anywhere else:

```julia-repl
pkg> add ProfileCanvas

julia> using ProfileCanvas

julia> @profview for _ in 1:30 pipeline(200_000) end
```

**3. Look for wide bars, then for red and yellow.** Wide means a lot of time. Red means Julia had to look up which
method to call while running. Yellow means the garbage collector ran there.

The [walkthrough](walkthrough.md) does this with a real program, and takes it from 20 ms to 8 ms.
