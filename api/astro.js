const REPO = "TehMoonYTOFC/Astro-Dream-Gui";

async function github(path, accept) {
  const response = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: accept,
      "User-Agent": "astro-loader",
    },
  });
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for /${path}`);
  }
  return response;
}

async function findScript() {
  if (process.env.GUI_PATH) {
    return process.env.GUI_PATH.split("/").map(encodeURIComponent).join("/");
  }
  const entries = await (await github("", "application/vnd.github+json")).json();
  const scripts = entries.filter((entry) => entry.type === "file" && /\.luau?$/i.test(entry.name));
  if (scripts.length !== 1) {
    throw new Error(`found ${scripts.length} .lua files in the repo root, set GUI_PATH on Vercel`);
  }
  return encodeURIComponent(scripts[0].name);
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  try {
    if (!process.env.GITHUB_TOKEN) {
      throw new Error("GITHUB_TOKEN is not set on Vercel");
    }
    const file = await github(await findScript(), "application/vnd.github.raw+json");
    res.status(200).send(await file.text());
  } catch (error) {
    // sent as Lua with status 200 so the reason shows up in the Roblox console
    res.status(200).send(`warn(${JSON.stringify(`[astro api] ${error.message}`)})`);
  }
};
