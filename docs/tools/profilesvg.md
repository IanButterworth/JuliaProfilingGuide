+++
group = "time"
order = 9
ask = ["cpu"]
name = "ProfileSVG.jl"
kind = "package"
url = "https://github.com/kimikage/ProfileSVG.jl"
line = "A flame graph as one SVG, for notebooks and documents."
good = ["Sharp at any size, and a single file", "Red for dynamic dispatch, orange for GC"]
bad = ["Slow with large profiles", "Deep stacks are cut off at maxdepth"]
instead = [["profilecanvas", "the profile is large, or you want to zoom in a lot"]]
can = "names lines types share"
partly = "ccode"
cost = "Low"
tested = "yes"
start = '''
using ProfileSVG
@profview pipeline(200_000)
ProfileSVG.save("profile.svg")
'''
shot = ["../live/profilesvg.svg", "The demo. `score` is red because of an untyped struct field.", "SVG flame graph of the demo"]
+++
