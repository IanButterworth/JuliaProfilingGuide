using Documenter, TOML
import Markdown

const REPO = "https://github.com/IanButterworth/JuliaProfilingGuide"
const SRC = joinpath(@__DIR__, "src")
const KINDS = Dict("builtin" => "Comes with Julia", "package" => "Julia package", "native" => "Outside Julia", "gpu" => "Hardware and GPU")
const OSES = ["linux" => "Linux", "mac" => "macOS", "win" => "Windows"]
const SETUP = ["Nothing to install", "One package or app", "Needs extra setup"]
const FEATURES = [
    "names" => "Julia function names", "lines" => "line numbers", "types" => "type problems", "allocs" => "allocations",
    "ccode" => "C and runtime code", "waiting" => "waiting", "timeline" => "order in time", "counts" => "exact counts",
    "compile" => "compilation"]
const USES = ["live" => "on a running process", "share" => "saved to a file", "ssh" => "over ssh"]

# Tools: `tools/<id>.md`, with TOML between the `+++` lines.

function load_tool(file)
    _, front, body = split(read(file, String), r"^\+\+\+\n"m; limit = 3)
    t = TOML.parse(front)
    t["id"], t["body"] = splitext(basename(file))[1], strip(body)
    get!(t, "os", first.(OSES))
    get!(t, "setup", t["kind"] == "builtin" ? 1 : 2)
    for k in ("can", "partly")
        t[k] = split(get(t, k, ""))
        issubset(t[k], [first.(FEATURES); first.(USES)]) || error("unknown feature in $file")
    end
    return t
end

const TOOLS = sort(map(load_tool, readdir(joinpath(@__DIR__, "tools"); join = true)); by = t -> (t["group"], t["order"]))
const BYID = Dict(t["id"] => t for t in TOOLS)

esc(s) = replace(s, '&' => "&amp;", '<' => "&lt;", '>' => "&gt;", '"' => "&quot;")
inline_html(s) = chopsuffix(chopprefix(strip(Markdown.html(Markdown.parse(s))), "<p>"), "</p>")
oslist(t) = join((n for (k, n) in OSES if k in t["os"]), ", ")
setup(t) = SETUP[t["setup"]] * (get(t, "code", false) ? ", and changes to your code" : "")
code_name(s) = occursin(r"@|^--", s) ? "`$s`" : s

raw(html) = "```@raw html\n$html\n```\n"
edit(path) = "```@meta\nEditURL = \"$REPO/blob/main/docs/$path\"\n```\n"

# Tool pages are one level down, so their assets are at `../../assets`.
figure(inner, caption) = raw("<figure class=\"shot\">$inner<figcaption>$(inline_html(caption))</figcaption></figure>")
image(file, caption, alt) =
    figure("<a href=\"../../assets/$file\"><img src=\"../../assets/$file\" alt=\"$(esc(alt))\" loading=\"lazy\"></a>", caption)

function start_block(code)
    code = chomp(code)
    lines = split(code, '\n')
    all(l -> isempty(l) || startswith(l, r"\$ |    "), lines) &&
        return "```bash\n" * join((chopprefix(l, "\$ ") for l in lines), "\n") * "\n```\n"
    lang = occursin(r"^julia> "m, code) ? "julia-repl" : startswith(code, "\$ ") ? "text" : "julia"
    return "```$lang\n$code\n```\n"
end

function media(t)
    if haskey(t, "live")
        file, caption = t["live"]
        link = " <a href=\"../../assets/$file\">Open it full screen.</a>"
        html = "<iframe src=\"../../assets/$file\" height=\"560\" title=\"$(esc(t["name"])) showing the demo\" loading=\"lazy\"></iframe>"
        return raw("<figure class=\"shot\">$html<figcaption>$(inline_html(caption))$link</figcaption></figure>")
    elseif haskey(t, "video")
        file, caption = t["video"]
        return figure("<video src=\"../../assets/$file\" controls muted loop playsinline preload=\"none\" poster=\"../../assets/img/livecodemap_overview.png\"></video>", caption)
    elseif haskey(t, "shot")
        file, caption, alt = t["shot"]
        return image(normpath("img", file), caption, alt)
    end
    return ""
end

function tool_page(t)
    body = replace(t["body"], r"^!\[(.*?)\]\((\S+) \"(.*)\"\)$"m => s -> begin
        m = match(r"^!\[(.*?)\]\((\S+) \"(.*)\"\)$", s)
        image(m[2], m[3], m[1])
    end)
    body = replace(body, r"\(t:([\w-]+)\)" => s"(\1.md)")
    listed(key, from) = join((n for (k, n) in from if k in t[key]), ", ")
    io = IOBuffer()
    println(io, edit("tools/$(t["id"]).md"))
    println(io, "# $(code_name(t["name"]))\n\n$(t["line"])\n")
    println(io, "| Runs on | Setup | Slows your code |\n|:--|:--|:--|\n| $(oslist(t)) | $(setup(t)) | $(t["cost"]) |\n")
    haskey(t, "problem") && println(io, "!!! warning \"Known problem\"\n    See [what goes wrong, and what to do until it is fixed](../about.md#$(t["problem"])).\n")
    println(io, "## Good at\n"); foreach(x -> println(io, "- ", x), t["good"])
    println(io, "\n## Not so good\n"); foreach(x -> println(io, "- ", x), t["bad"])
    haskey(t, "start") && println(io, "\n## Quick start\n\n", start_block(t["start"]))
    println(io, "\n", media(t), "\n", body, "\n")
    println(io, "## What it shows\n")
    for (title, key, from) in (("Shows", "can", FEATURES), ("Partly", "partly", FEATURES), ("Works", "can", USES))
        s = listed(key, from)
        isempty(s) || println(io, "- **$title:** $s")
    end
    if !isempty(t["instead"])
        println(io, "\n## Use something else if\n")
        foreach(((id, why),) -> println(io, "- $why: [$(code_name(BYID[id]["name"]))]($id.md)"), t["instead"])
    end
    official = startswith(t["url"], "https://docs.julialang.org") ? "Official documentation" : "Project home"
    println(io, "\n---\n\n[$official]($(t["url"])). ", t["tested"] == "yes" ? "We ran this for the guide." :
        "We described this from its documentation, and didn't run it.", " [Back to the library](../library.md).")
    write(joinpath(SRC, "tools", "$(t["id"]).md"), take!(io))
end

# Library and home page

function card(t)
    thumb = haskey(t, "shot") ? normpath("img", t["shot"][1]) : get(Dict("profilecanvas" => "img/profilecanvas.png",
        "statprofilerhtml" => "img/statprofiler.png", "livecodemap" => "img/livecodemap_overview.png"), t["id"], nothing)
    pic = thumb === nothing ? "" : "<img src=\"../assets/$thumb\" alt=\"\" loading=\"lazy\">"
    return """<li><a class="name" href="../tools/$(t["id"])/">$(esc(t["name"]))</a>$pic<p>$(inline_html(t["line"]))</p>
    <p class="pro">$(inline_html(t["good"][1]))</p><p class="con">$(inline_html(t["bad"][1]))</p><span class="meta">$(setup(t)) · $(oslist(t))</span></li>"""
end
cards(group) = raw("<ul class=\"cards\">" * join(card(t) for t in TOOLS if t["group"] == group) * "</ul>")

function showcase()
    items = TOML.parsefile(joinpath(@__DIR__, "showcase.toml"))["item"]
    tiles = join(map(items) do s
        name, pic = esc(BYID[s["tool"]]["name"]), replace(s["img"], ".png" => ".jpg")
        "<a class=\"shot-tile\" href=\"tools/$(s["tool"])/\"><img src=\"assets/thumbs/$pic\" alt=\"\" loading=\"lazy\"><b>$name</b><span>$(esc(s["text"]))</span></a>"
    end)
    return raw("<div class=\"showcase\" role=\"group\" aria-label=\"What the tools look like\"><div class=\"tiles\">$tiles</div></div>")
end

js(x::AbstractString) = repr(String(x))
js(x::Union{Bool,Integer}) = string(x)
js(x::AbstractVector) = "[" * join(js.(x), ",") * "]"
function write_tools_js()
    rows = map(TOOLS) do t
        fields = ["name" => t["name"], "page" => "tools/$(t["id"])/", "kind" => KINDS[t["kind"]], "ask" => t["ask"], "os" => t["os"],
                  "setup" => t["setup"], "needs" => setup(t), "note" => inline_html(t["line"]), "good" => inline_html(t["good"][1]), "bad" => inline_html(t["bad"][1])]
        "{" * join(("$k:$(js(v))" for (k, v) in fields), ",") * "}"
    end
    write(joinpath(SRC, "assets", "tools.js"), "window.PROFILING_TOOLS=[\n" * join(rows, ",\n") * "\n];\n")
end

for t in TOOLS, (id, _) in t["instead"]
    haskey(BYID, id) || error("$(t["id"]) points to an unknown tool: $id")
end
rm(joinpath(SRC, "tools"); recursive = true, force = true)
mkpath(joinpath(SRC, "tools"))
foreach(tool_page, TOOLS)
template(name) = edit("templates/$name") * "\n" * read(joinpath(@__DIR__, "templates", name), String)
write(joinpath(SRC, "index.md"), replace(template("index.md"), "{{showcase}}" => showcase()))
write(joinpath(SRC, "library.md"), replace(replace(template("library.md"), "{{n}}" => length(TOOLS)), r"\{\{(\w+)\}\}" => s -> cards(s[3:end-2])))
write(joinpath(SRC, "assets", "lab-data.js"), "window.LAB = " * strip(read(joinpath(@__DIR__, "lab.json"), String)) * ";\n")
write_tools_js()

makedocs(;
    sitename = "Profiling Julia",
    authors = "Ian Butterworth and contributors",
    repo = Remotes.GitHub("IanButterworth", "JuliaProfilingGuide"),
    format = Documenter.HTML(;
        prettyurls = true,
        canonical = "https://ianbutterworth.github.io/JuliaProfilingGuide/",
        edit_link = "main",
        assets = ["assets/guide.css", "assets/tools.js", "assets/picker.js"],
        size_threshold = nothing,
        inventory_version = "",
    ),
    pages = [
        "Home" => "index.md",
        hide("Tool library" => "library.md", ["tools/$(t["id"]).md" for t in TOOLS]),
        "Walkthrough" => "walkthrough.md",
        "How profilers work" => "concepts.md",
        "About" => "about.md",
    ],
)

deploydocs(; repo = "github.com/IanButterworth/JuliaProfilingGuide.git", devbranch = "main",
           devurl = "", versions = nothing)
