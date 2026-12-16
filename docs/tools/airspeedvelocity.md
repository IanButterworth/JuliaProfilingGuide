+++
group = "change"
order = 3
ask = ["bench"]
name = "AirspeedVelocity.jl"
kind = "package"
url = "https://github.com/MilesCranmer/AirspeedVelocity.jl"
line = "Benchmarks a package across commits, and comments on pull requests."
good = ["Catches a slowdown before you merge it", "Ready-made GitHub Action"]
bad = ["Shared CI machines are noisy: trust allocation counts more than times"]
instead = [["perfchecker", "you want to compare released versions"]]
can = "allocs share ssh"
cost = "A separate job"
tested = "docs"
+++
