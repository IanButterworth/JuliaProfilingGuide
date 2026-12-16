+++
group = "types"
order = 2
ask = ["cpu"]
name = "ProfileView.jl"
kind = "package"
url = "https://github.com/timholy/ProfileView.jl"
line = "A flame graph window that leads from a red bar to the reason for it."
good = ["Click a bar, then inspect its types or open Cthulhu right there", "Right-click opens your editor"]
bad = ["Needs GTK and a display", "Reports of trouble with Wayland, and next to GLMakie"]
instead = [["profilecanvas", "GTK gives you trouble"], ["jet", "you want all the type problems as a list"]]
can = "names lines types"
partly = "ccode share"
cost = "Low"
tested = "docs"
start = '''
using ProfileView, Cthulhu
@profview pipeline(200_000)
# click a bar, then:
warntype_clicked()
descend_clicked()
'''
shot = ["profileview.png", "From the ProfileView README (MIT licence).", "ProfileView window with a flame graph"]
+++

Discourse threads about [Wayland](https://discourse.julialang.org/t/125376) and [GLMakie](https://discourse.julialang.org/t/132515).
