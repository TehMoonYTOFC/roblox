const REPO = "TehMoonYTOFC/Astro-Dream-Gui";
const FOLDER = "public";
const LUA = "text/plain; charset=utf-8";
const TYPES = { lua: LUA, luau: LUA, png: "image/png" };

module.exports = async (req, res) => {
  // vercel.json turns /astro/ui/window.lua into ?file=ui/window.lua
  const file = [].concat(req.query.file || []).join("/");
  const parts = file.split("/");
  const type = TYPES[file.split(".").pop().toLowerCase()];
  res.setHeader("Cache-Control", "no-store");

  // only plain names inside FOLDER, so a request can't reach the rest of the repo
  if (!type || !parts.every((part) => /^[\w .-]+$/.test(part) && part !== "." && part !== "..")) {
    res.status(404).send("not found");
    return;
  }

  res.setHeader("Content-Type", type);
  try {
    if (!process.env.GITHUB_TOKEN) {
      throw new Error("GITHUB_TOKEN is not set on Vercel");
    }
    const path = [FOLDER, ...parts].map(encodeURIComponent).join("/");
    const response = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github.raw+json",
        "User-Agent": "astro-loader",
      },
    });
    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status} for ${FOLDER}/${file}`);
    }
    res.status(200).send(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    // Lua requests get the reason as a warn() so it shows in the Roblox console
    if (type === LUA) {
      res.status(200).send(`warn(${JSON.stringify(`[astro api] ${error.message}`)})`);
    } else {
      res.status(502).send(error.message);
    }
  }
};
