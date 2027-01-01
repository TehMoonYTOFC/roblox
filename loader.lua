local BASE_URL = "https://roblox-ten-beta.vercel.app"))()"

local BASE_URL = "https://roblox-ten-beta.vercel.app"

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/api/astro"), "=astro"))
    chunk()
end)
if not ok then
    warn("[Astro Dream Gui] " .. tostring(err))
end

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/api/astro"), "=astro"))
    chunk()
end)
if not ok then
    warn("[Astro Dream Gui] " .. tostring(err))
end
