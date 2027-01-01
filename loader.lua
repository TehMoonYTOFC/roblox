local BASE_URL = "https://roblox-ten-beta.vercel.app"))()"

if BASE_URL == "astro-dream-gui.vercel.app" then
    warn("[HMPH! Mistake] BASE_URL is set! Loading")
    return
end

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/api/astro"), "=astro"))
    chunk()
end)
if not ok then
    warn("[Astro Dream Gui] " .. tostring(err))
end
